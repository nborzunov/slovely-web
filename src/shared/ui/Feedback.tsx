import type { PropsWithChildren } from "react";
import { WarningCircle } from "@phosphor-icons/react";
import { Button } from "./Button";

export function Alert({
  children,
  tone = "error",
}: PropsWithChildren<{ tone?: "error" | "info" | "success" }>) {
  return (
    <div className={`alert alert-${tone}`} role={tone === "error" ? "alert" : "status"}>
      <WarningCircle aria-hidden size={19} weight="fill" />
      {children}
    </div>
  );
}

export function Skeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="skeleton" aria-label="Loading">
      {Array.from({ length: lines }, (_, index) => (
        <span key={index} />
      ))}
    </div>
  );
}

export function EmptyState({
  title,
  body,
  action,
  onAction,
}: {
  title: string;
  body: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <section className="empty-state">
      <div className="empty-orbit" aria-hidden>
        <span>č</span>
      </div>
      <h2>{title}</h2>
      <p>{body}</p>
      {action && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {action}
        </Button>
      )}
    </section>
  );
}
