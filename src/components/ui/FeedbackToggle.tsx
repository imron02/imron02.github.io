import { Volume2, VolumeX } from "lucide-react";
import { useLocale } from "../../lib/locale";
import { useSyncExternalStore } from "react";
import {
  isFeedbackEnabled,
  setFeedbackEnabled,
  subscribeFeedback,
} from "../../lib/feedback/preference";
import IconButton from "./IconButton";

export default function FeedbackToggle() {
  const { messages } = useLocale();
  const enabled = useSyncExternalStore(subscribeFeedback, isFeedbackEnabled, () => false);

  const toggle = (): void => {
    const next = !enabled;
    setFeedbackEnabled(next);
    if (next) void import("../../lib/feedback/effects").then(({ playClick }) => playClick());
  };

  return (
    <IconButton
      label={messages.shell.feedback}
      className="size-11"
      tone={enabled ? "primary" : "default"}
      aria-pressed={enabled}
      onClick={toggle}
      icon={
        enabled ? (
          <Volume2 size={14} aria-hidden="true" />
        ) : (
          <VolumeX size={14} aria-hidden="true" />
        )
      }
    />
  );
}
