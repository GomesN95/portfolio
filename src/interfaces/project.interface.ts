export interface IProject {
  name: string;
  client: string;
  summary: string;
  stack: string[];
  href?: string;
  period?: string;
  status: "live" | "case-study" | "private";
}
