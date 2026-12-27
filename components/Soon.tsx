import { getDict, type Locale } from "../lib/i18n";
import { whatsappUrl } from "../lib/whatsapp";

export default function Soon({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  return (
    <div className="soon">
      <h2>{t.soonTitle}</h2>
      <p>{t.soonText}</p>
      <a className="btn solid" href={whatsappUrl(t.msgHello)} target="_blank" rel="noopener noreferrer">{t.whatsapp}</a>
    </div>
  );
}
