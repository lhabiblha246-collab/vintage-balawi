import { getDict, type Locale } from "../lib/i18n";

export default function Price({ mad, eur, locale }: { mad: number; eur?: number | null; locale: Locale }) {
  return (
    <span className="price">
      {mad} {getDict(locale).currency}
      {eur ? <> <span aria-hidden="true">·</span> <bdi dir="ltr">€{eur}</bdi></> : null}
    </span>
  );
}
