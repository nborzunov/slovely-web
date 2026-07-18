import { useTranslation } from "react-i18next";
import type { CorrectionResult } from "../../shared/api/types";

function FeedbackBody({
  from,
  to,
  explanation,
  variant,
}: {
  from: string;
  to: string;
  explanation: string;
  variant: "mistake" | "fluency";
}) {
  return (
    <>
      <p className={`feedback-swap feedback-swap-${variant}`}>
        <span>{from}</span>
        <strong>{to}</strong>
      </p>
      <p className="feedback-explanation">{explanation}</p>
    </>
  );
}

export function CorrectionFeedback({ correction }: { correction: CorrectionResult | null }) {
  const { t } = useTranslation();
  const mistakes = correction?.mistakes ?? [];
  const fluencyTip = correction?.fluency_tip ?? null;
  const hasFeedback = mistakes.length > 0 || fluencyTip;

  if (!hasFeedback) return null;

  return (
    <section className="correction-panel" aria-label={t("correctionFeedbackLabel")}>
      {mistakes.length > 0 && (
        <div className="correction-section">
          <h3>{t("correctionMistakesLabel")}</h3>
          <ul className="feedback-list">
            {mistakes.map((mistake, index) => (
              <li className="feedback-item" key={`${mistake.span}-${mistake.fix}-${index}`}>
                <FeedbackBody
                  from={mistake.span}
                  to={mistake.fix}
                  explanation={mistake.explanation}
                  variant="mistake"
                />
              </li>
            ))}
          </ul>
        </div>
      )}
      {fluencyTip && (
        <div className="correction-section correction-section-fluency">
          <h3>{t("fluencyTipLabel")}</h3>
          <div className="fluency-tip-card">
            <FeedbackBody
              from={fluencyTip.span}
              to={fluencyTip.suggestion}
              explanation={fluencyTip.explanation}
              variant="fluency"
            />
            {fluencyTip.pattern && <p className="fluency-pattern">{fluencyTip.pattern}</p>}
          </div>
        </div>
      )}
      <p className="repeat-nudge">{t("repeatNudge")}</p>
    </section>
  );
}
