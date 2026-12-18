import Button from "../ui/Button";
import { useLocale } from "../../lib/locale";
import type { Locale } from "../../lib/localePreference";

export default function LanguagePicker({ compact = false }: { compact?: boolean }) {
  const { locale, messages, setLocale } = useLocale();
  const options: { locale: Locale; name: string; short: string }[] = [
    { locale: "en", name: "English", short: "EN" },
    { locale: "id", name: "Bahasa Indonesia", short: "ID" },
  ];

  return (
    <div role="group" aria-label={messages.shell.language} className="flex items-center gap-1">
      {options.map((option) => (
        <Button
          key={option.locale}
          type="button"
          lang={option.locale}
          aria-label={compact ? option.short + " · " + option.name : option.name}
          aria-pressed={locale === option.locale}
          variant={locale === option.locale ? "secondary" : "ghost"}
          className={compact ? "size-11 min-h-11 px-1.5 text-[9px]" : "min-h-11 px-3 text-[10px]"}
          onClick={() => setLocale(option.locale)}
        >
          {compact ? option.short : option.name}
        </Button>
      ))}
    </div>
  );
}
