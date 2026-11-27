import type { ReactNode } from "react";

/** The four KLA Difference points; bodies carry <mark> highlights. */
export type DifferencePoint = { title: string; body: ReactNode[] };

export const DIFFERENCE_POINTS: DifferencePoint[] = [
  {
    title: "Big-firm pedigree",
    body: [
      <>KLA&apos;s work is <mark>shaped by training at Cleary Gottlieb, Hogan Lovells and Faegre Drinker, and by a Harvard Law education.</mark> That means rigorous drafting, disciplined negotiation and the judgment to tell which issues matter on a deal and which do not.</>,
      <>Clients get the experience of handling public and private M&amp;A, financings, governance and complex commercial agreements for private equity sponsors, Fortune 500 companies, family offices and founder-led businesses.</>,
    ],
  },
  {
    title: "Business-minded counsel",
    body: [
      <>A lawyer who only answers legal questions leaves the real work to you. KLA <mark>starts with your commercial objectives, weighs risk in the context of your business, and focuses on getting the deal done.</mark></>,
      <>Its in-house experience as general counsel of a fast-growing, AI-driven company means advice that reflects how operators think: speed, trade-offs, board and investor expectations, and a business that cannot wait weeks for a memo.</>,
    ],
  },
  {
    title: "Technology as a competitive advantage",
    body: [
      <>KLA uses AI and modern legal technology to <mark>remove the inefficiencies that inflate legal bills and slow deals:</mark> first drafts, diligence, document review, issue spotting and routine turnarounds.</>,
      <>Every output is reviewed and refined by an experienced attorney. The technology speeds up the work, and the lawyer remains responsible for the judgment. You get faster execution, and you are not paying senior rates for work a well-run process can do better.</>,
    ],
  },
  {
    title: "A fundamentally better economic model",
    body: [
      <>Traditional firms carry significant overhead and rely on leverage structures that pass cost to the client. KLA does not. <mark>You work directly with the senior lawyer who does the work,</mark> and you buy only the capacity you need, from a few hours a month to a steady embedded relationship.</>,
      <>No junior associate pyramid, no full-time salary, no unused retainer.</>,
    ],
  },
];
