import { padIndex } from "@/lib/landing/format";

/** One numbered service area. */
export default function ServiceItem({ index, title, body }: { index: number; title: string; body: string }) {
  return <div className="svc"><div className="n">{padIndex(index)}</div><h3>{title}</h3><p>{body}</p></div>;
}
