export interface IProject {
  name: string;
  client: string;
  summary: string;
  highlight?: string;
  stack: string[];
  href?: string;
  period?: string;
  status: "live" | "case-study" | "private";
}
