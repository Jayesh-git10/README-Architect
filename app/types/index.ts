export type SectionType =
  | "project-info"
  | "badges"
  | "tech-stack"
  | "features"
  | "installation"
  | "usage"
  | "api-table"
  | "screenshots"
  | "mermaid"
  | "contributing-license";

export interface READMESection {
  id: string;
  type: SectionType;
  title: string;
  isOpen: boolean; // Editor open/collapse status
  data: any;
}
