import { useTranslation } from "react-i18next";
import { Button } from "../../shared/ui/Button";
import { Alert } from "../../shared/ui/Feedback";
import { Field, Input } from "../../shared/ui/Field";

export type TopicValue = "everyday" | "food" | "shopping" | "housing" | "work" | "health";

const topics: Array<{ value: TopicValue; labelKey: string }> = [
  { value: "everyday", labelKey: "topicEveryday" },
  { value: "food", labelKey: "topicFood" },
  { value: "shopping", labelKey: "topicShopping" },
  { value: "housing", labelKey: "topicHousing" },
  { value: "work", labelKey: "topicWork" },
  { value: "health", labelKey: "topicHealth" },
];

export function TopicPicker({
  pending,
  error,
  customTopic,
  customTopicOpen,
  onCustomTopicChange,
  onCustomTopicOpen,
  onCustomTopicCancel,
  onCustomTopicSubmit,
  onSelectTopic,
}: {
  pending: boolean;
  error: string | null;
  customTopic: string;
  customTopicOpen: boolean;
  onCustomTopicChange: (value: string) => void;
  onCustomTopicOpen: () => void;
  onCustomTopicCancel: () => void;
  onCustomTopicSubmit: () => void;
  onSelectTopic: (topic: TopicValue) => void;
}) {
  const { t } = useTranslation();

  return (
    <section className="topic-picker" aria-labelledby="topic-picker-title">
      <div className="topic-picker-copy">
        <p className="kicker">{t("topicPickerKicker")}</p>
        <h2 id="topic-picker-title">{t("topicPickerTitle")}</h2>
        <p>{t("topicPickerBody")}</p>
      </div>
      {error && <Alert tone="info">{error}</Alert>}
      {customTopicOpen ? (
        <div className="custom-topic-card">
          <Field label={t("customTopicLabel")} hint={t("customTopicExamples")}>
            <Input
              value={customTopic}
              placeholder={t("customTopicPlaceholder")}
              onChange={(event) => onCustomTopicChange(event.target.value)}
              disabled={pending}
            />
          </Field>
          <div className="custom-topic-actions">
            <Button variant="quiet" disabled={pending} onClick={onCustomTopicCancel}>
              {t("cancel")}
            </Button>
            <Button disabled={!customTopic.trim() || pending} onClick={onCustomTopicSubmit}>
              {t("customTopicSubmit")}
            </Button>
          </div>
        </div>
      ) : (
        <div className="topic-grid">
          {topics.map((topic) => (
            <button
              key={topic.value}
              className="topic-button"
              disabled={pending}
              onClick={() => onSelectTopic(topic.value)}
            >
              {t(topic.labelKey)}
            </button>
          ))}
          <button
            className="topic-button topic-button-custom"
            disabled={pending}
            onClick={onCustomTopicOpen}
          >
            {t("topicCustom")}
          </button>
        </div>
      )}
    </section>
  );
}
