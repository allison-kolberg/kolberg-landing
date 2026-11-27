/** One disclaimer paragraph with a bold lead-in; `full` spans both columns. */
export default function LegalNotice({ title, text, full = false }: { title: string; text: string; full?: boolean }) {
  return <p className={full ? "full" : undefined}><strong>{title}</strong>{` ${text}`}</p>;
}
