import { ArrowUp, ChatCircleDots, Microphone } from "@phosphor-icons/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../../shared/api/client";
import { ApiError, type ChatTurn, type MessageResponse, type Settings } from "../../shared/api/types";
import { Button } from "../../shared/ui/Button";
import { Alert, Skeleton } from "../../shared/ui/Feedback";
import { CorrectionFeedback } from "./CorrectionFeedback";
import { TopicPicker, type TopicValue } from "./TopicPicker";
import { VoiceComposer } from "./VoiceComposer";

type LocalTurn = ChatTurn & { state?: "pending" | "failed" };

function responseText(value: MessageResponse) {
  return value.reply;
}

export function normalizeTurns(pages: ChatTurn[][]) {
  const map = new Map<number, ChatTurn>();
  pages.flat().forEach((turn) => map.set(turn.id, turn));
  return [...map.values()].sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at));
}

export function Practice({
  onReset,
  settings,
  onSettingsChange,
}: {
  onReset: () => void;
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
}) {
  const { t } = useTranslation();
  const [pages, setPages] = useState<ChatTurn[][]>([]);
  const [cursor, setCursor] = useState<number | null | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState(() => sessionStorage.getItem("chatty-draft") ?? "");
  const [local, setLocal] = useState<LocalTurn[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const [topicError, setTopicError] = useState<string | null>(null);
  const [customTopicOpen, setCustomTopicOpen] = useState(false);
  const [customTopic, setCustomTopic] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const turns = useMemo<LocalTurn[]>(() => [...normalizeTurns(pages), ...local], [pages, local]);
  const showTopicPicker =
    !loading && turns.every((turn) => !turn.user_content) && (settings.awaiting_topic_change_opener || turns.length === 0);

  const appendAssistantTurn = (response: MessageResponse) => {
    setLocal((value) => [
      ...value,
      {
        id: -Date.now(),
        user_content: "",
        input_source: "text",
        source_platform: "web",
        ai_reply_text: responseText(response),
        has_audio: false,
        correction: response.correction,
        created_at: new Date().toISOString(),
      },
    ]);
  };

  const load = async (before?: number) => {
    const height = listRef.current?.scrollHeight ?? 0;
    const page = await api.history(before);
    setPages((value) => (before ? [...value, page.turns] : [page.turns]));
    setCursor(page.next_cursor);
    requestAnimationFrame(() => {
      if (before && listRef.current)
        listRef.current.scrollTop += listRef.current.scrollHeight - height;
    });
  };
  useEffect(() => {
    queueMicrotask(() => {
      void load()
        .catch((reason: ApiError) => setError(reason))
        .finally(() => setLoading(false));
    });
  }, []);
  useEffect(() => {
    sessionStorage.setItem("chatty-draft", draft);
  }, [draft]);
  const submit = async (text: string, source: "text" | "voice") => {
    const clean = text.trim();
    if (!clean || pending) return;
    const tempId = -Date.now();
    const temp: LocalTurn = {
      id: tempId,
      user_content: clean,
      input_source: source,
      source_platform: "web",
      ai_reply_text: "",
      has_audio: false,
      correction: null,
      created_at: new Date().toISOString(),
      state: "pending",
    };
    setPending(true);
    setError(null);
    setLocal((value) => [...value, temp]);
    if (source === "text") setDraft("");
    try {
      const response = await api.message({
        text: clean,
        correction_mode: "comprehensive",
        input_source: source,
        source_platform: "web",
        record_usage: true,
        idempotency_key: crypto.randomUUID(),
      });
      setLocal((value) =>
        value.map((turn) =>
          turn.id === tempId
            ? {
                ...turn,
                ai_reply_text: responseText(response),
                correction: response.correction,
                state: undefined,
              }
            : turn,
        ),
      );
      if (settings.awaiting_topic_change_opener) {
        onSettingsChange({ ...settings, awaiting_topic_change_opener: false, topic: "everyday" });
      }
      void load();
    } catch (reason) {
      const apiError = reason as ApiError;
      if (apiError.kind === "paywall") {
        setLocal((value) => value.filter((turn) => turn.id !== tempId));
        if (source === "text") setDraft(clean);
        setError(apiError);
        return;
      }
      setLocal((value) =>
        value.map((turn) => (turn.id === tempId ? { ...turn, state: "failed" } : turn)),
      );
      if (source === "text") setDraft(clean);
      setError(apiError);
      throw reason;
    } finally {
      setPending(false);
    }
  };
  const voice = async (blob: Blob) => {
    const transcript = await api.transcribe(blob);
    await submit(transcript.text, "voice");
  };
  const opener = async () => {
    if (pending) return;
    setPending(true);
    setError(null);
    try {
      const response = await api.opener();
      appendAssistantTurn(response);
    } catch (reason) {
      setError(reason as ApiError);
    } finally {
      setPending(false);
    }
  };

  const chooseTopic = async (values: Partial<Settings>) => {
    if (pending) return;
    setPending(true);
    setError(null);
    setTopicError(null);
    try {
      const saved = await api.updateSettings({
        ...values,
        clear_awaiting_topic_change_opener: true,
      });
      onSettingsChange(saved);
      const response = await api.opener();
      appendAssistantTurn(response);
    } catch (reason) {
      setError(reason as ApiError);
    } finally {
      setPending(false);
    }
  };

  const handleTopicSelect = (topic: TopicValue) => {
    void chooseTopic({ topic, session_topic_text: null });
  };

  const handleCustomTopicSubmit = async () => {
    const clean = customTopic.trim();
    if (!clean || pending) return;
    setPending(true);
    setError(null);
    setTopicError(null);
    try {
      const saved = await api.updateSettings({
        custom_topic: clean,
        clear_awaiting_topic_change_opener: true,
      });
      onSettingsChange(saved);
      const response = await api.opener();
      appendAssistantTurn(response);
      setCustomTopicOpen(false);
    } catch (reason) {
      const apiError = reason as ApiError;
      if (apiError.kind === "validation") {
        setCustomTopicOpen(false);
        setTopicError(t("customTopicRejected"));
        return;
      }
      setError(apiError);
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="practice" aria-labelledby="practice-title">
      <header className="practice-header">
        <div>
          <p className="kicker">Everyday Slovenian</p>
          <h1 id="practice-title">A living conversation.</h1>
        </div>
        <Button variant="quiet" onClick={onReset}>
          Reset
        </Button>
      </header>
      {error && (
        <Alert tone={error.kind === "paywall" ? "info" : "error"}>
          {error.kind === "offline"
            ? t("offline")
            : error.kind === "rate-limit"
              ? `Slow down for a moment${error.retryAfter ? `. Try again in ${error.retryAfter} seconds.` : "."}`
              : error.message}
          {error.kind === "paywall" && error.paywall?.checkoutUrl && (
            <p>
              <a href={error.paywall.checkoutUrl} target="_blank" rel="noreferrer">
                {t("subscribe")}
              </a>
            </p>
          )}
        </Alert>
      )}
      <div className="turn-list" ref={listRef} aria-live="polite">
        {loading ? (
          <Skeleton lines={4} />
        ) : showTopicPicker ? (
          <TopicPicker
            pending={pending}
            error={topicError}
            customTopic={customTopic}
            customTopicOpen={customTopicOpen}
            onCustomTopicChange={setCustomTopic}
            onCustomTopicOpen={() => {
              setTopicError(null);
              setCustomTopicOpen(true);
            }}
            onCustomTopicCancel={() => setCustomTopicOpen(false)}
            onCustomTopicSubmit={() => void handleCustomTopicSubmit()}
            onSelectTopic={handleTopicSelect}
          />
        ) : (
          <>
            {cursor && (
              <Button variant="quiet" className="older-button" onClick={() => void load(cursor)}>
                {" "}
                <ArrowUp />
                {t("loadOlder")}
              </Button>
            )}
            {turns.map((turn) => (
              <article className={`turn ${turn.state ? `turn-${turn.state}` : ""}`} key={turn.id}>
                {turn.user_content && (
                  <div className="learner-message">
                    {turn.input_source === "voice" && (
                      <span className="source-label">
                        <Microphone size={14} />
                        {turn.source_platform === "web" ? t("webVoice") : t("telegramVoice")}
                      </span>
                    )}
                    <p>{turn.user_content}</p>
                  </div>
                )}
                {turn.state === "pending" ? (
                  <div className="reply-pending">
                    <span />
                    <span />
                    <span />
                    <span className="sr-only">Chatty is thinking</span>
                  </div>
                ) : (
                  turn.ai_reply_text && (
                    <div className="chatty-reply">
                      <span className="reply-mark" aria-hidden>
                        č
                      </span>
                      <div>
                        <p>{turn.ai_reply_text}</p>
                        <CorrectionFeedback correction={turn.correction ?? null} />
                      </div>
                    </div>
                  )
                )}
                {turn.state === "failed" && (
                  <span className="turn-error">Not sent. Your draft is restored.</span>
                )}
              </article>
            ))}
          </>
        )}
      </div>
      <footer className="composer">
        <label className="sr-only" htmlFor="message">
          {t("messagePlaceholder")}
        </label>
        <textarea
          id="message"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void submit(draft, "text").catch(() => undefined);
            }
          }}
          placeholder={t("messagePlaceholder")}
          disabled={pending}
        />
        <button
          className="send-button"
          aria-label={t("send")}
          disabled={!draft.trim() || pending}
          onClick={() => void submit(draft, "text").catch(() => undefined)}
        >
          <ArrowUp weight="bold" />
        </button>
        <VoiceComposer disabled={pending} onSubmit={voice} />
        <span className="composer-hint">
          <ChatCircleDots />
          Enter sends. Shift + Enter adds a line.
        </span>
      </footer>
    </section>
  );
}
