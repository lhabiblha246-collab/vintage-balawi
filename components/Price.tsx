import { getDict, type Locale } from "../lib/i18n";

export default function Price({ mad, old, locale }: { mad: number; old?: number; locale: Locale }) {
  const { currency } = getDict(locale);
  return (
    <span className="price">
      {mad} {currency}
      {old && old > mad ? <del>{old} {currency}</del> : null}
    </span>
  );
}
