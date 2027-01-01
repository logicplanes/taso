import { LocaleProvider, loadUiMessages, resolveUiLocale } from "@logicplanes/taso/i18n";

const locale = resolveUiLocale(navigator.language);
const messages = await loadUiMessages(locale);

export function Localized({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider locale={locale} messages={messages}>
      {children}
    </LocaleProvider>
  );
}
