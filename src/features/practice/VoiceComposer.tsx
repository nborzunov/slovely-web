import { Microphone, Stop, Trash } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ApiError } from "../../shared/api/types";
import { Button } from "../../shared/ui/Button";
import { Alert } from "../../shared/ui/Feedback";
import { practiceErrorMessage } from "./practice-errors";
import { canRecord, MAX_RECORDING_SECONDS, VoiceRecorder, type RecorderState } from "./recorder";

export function VoiceComposer({
  disabled,
  onSubmit,
}: {
  disabled: boolean;
  onSubmit: (blob: Blob) => Promise<void>;
}) {
  const { t } = useTranslation();
  const recorder = useRef(new VoiceRecorder());
  const [state, setState] = useState<RecorderState>("idle");
  const [seconds, setSeconds] = useState(0);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (state !== "recording") return;
    const timer = window.setInterval(
      () =>
        setSeconds((value) => {
          if (value + 1 >= MAX_RECORDING_SECONDS) recorder.current.stop();
          return Math.min(value + 1, MAX_RECORDING_SECONDS);
        }),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [state]);
  useEffect(() => () => recorder.current.cancel(), []);
  if (!canRecord())
    return (
      <span className="voice-unavailable">
        Voice recording is not supported here. Text practice is ready.
      </span>
    );
  const start = async () => {
    setState("requesting");
    setError(null);
    setSeconds(0);
    try {
      await recorder.current.start((value) => {
        setBlob(value);
        setState("review");
      });
      setState("recording");
    } catch {
      setState("error");
      setError("Microphone access is blocked. Allow it in browser settings or use text.");
    }
  };
  const discard = () => {
    recorder.current.cancel();
    setBlob(null);
    setState("idle");
    setSeconds(0);
  };
  const send = async () => {
    if (!blob) return;
    setState("requesting");
    try {
      await onSubmit(blob);
      discard();
    } catch (reason) {
      setState("review");
      setError(
        reason instanceof ApiError
          ? practiceErrorMessage(reason, t)
          : reason instanceof Error
            ? reason.message
            : t("voiceUnavailable"),
      );
    }
  };
  return (
    <div className="voice-composer">
      {error && <Alert>{error}</Alert>}
      {state === "recording" ? (
        <div className="recording-status" role="status">
          <span className="recording-time">
            {String(Math.floor(seconds / 60)).padStart(2, "0")}:
            {String(seconds % 60).padStart(2, "0")}
          </span>
          <span>Listening</span>
          <Button variant="secondary" onClick={() => recorder.current.stop()}>
            <Stop weight="fill" />
            {t("stop")}
          </Button>
          <Button variant="quiet" onClick={discard}>
            <Trash />
            {t("cancel")}
          </Button>
        </div>
      ) : state === "review" ? (
        <div className="recording-status">
          <span>Recording ready</span>
          <Button onClick={() => void send()} disabled={disabled}>
            Send transcription
          </Button>
          <Button variant="quiet" onClick={discard}>
            <Trash />
            {t("cancel")}
          </Button>
        </div>
      ) : (
        <Button
          variant="quiet"
          disabled={disabled || state === "requesting"}
          onClick={() => void start()}
        >
          <Microphone size={19} />
          {t("record")}
        </Button>
      )}
    </div>
  );
}
