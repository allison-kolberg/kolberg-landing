import type { ReactNode } from "react";

/** The three KLA Difference points; bodies carry <mark> highlights. */
export type DifferencePoint = { title: string; body: ReactNode[] };

export const DIFFERENCE_POINTS: DifferencePoint[] = [
  {
    title: "Big-firm pedigree",
    body: [
      <>KLA&apos;s work is <mark>shaped by training at Cleary Gottlieb, Hogan Lovells and Faegre Drinker, and by a Harvard Law education.</mark> That means experience handling public and private M&amp;A, financings, governance and complex commercial agreements for private equity sponsors, Fortune 500 companies, family offices and founder-led businesses.</>,
    ],
  },
  {
    title: "In-house experience",
    body: [
      <>A lawyer who only answers legal questions leaves the real work to you. KLA <mark>starts with your commercial objectives, weighs risk in the context of your business, and focuses on getting the deal done.</mark></>,
      <>Get advice that reflects how operators act, not how lawyers think.</>,
    ],
  },
  {
    title: "Technology as a tool",
    body: [
      <>KLA uses AI and modern legal technology to <mark>remove the inefficiencies that inflate legal bills and slow deals.</mark> You get faster execution without paying pyramid staffing rates for work a well-run process can do better.</>,
    ],
  },
];
