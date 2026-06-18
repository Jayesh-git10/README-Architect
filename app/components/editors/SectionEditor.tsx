import * as React from "react";
import { READMESection } from "../../types";
import { ProjectInfoEditor } from "./ProjectInfoEditor";
import { BadgesEditor } from "./BadgesEditor";
import { TechStackEditor } from "./TechStackEditor";
import { FeaturesEditor } from "./FeaturesEditor";
import { InstructionsEditor } from "./InstructionsEditor";
import { UsageEditor } from "./UsageEditor";
import { ApiTableEditor } from "./ApiTableEditor";
import { ScreenshotsEditor } from "./ScreenshotsEditor";
import { MermaidEditor } from "./MermaidEditor";
import { LicenseEditor } from "./LicenseEditor";

interface SectionEditorProps {
  section: READMESection;
  onChange: (newData: any) => void;
}

export const SectionEditor: React.FC<SectionEditorProps> = ({ section, onChange }) => {
  switch (section.type) {
    case "project-info":
      return <ProjectInfoEditor data={section.data} onChange={onChange} />;
    case "badges":
      return <BadgesEditor data={section.data} onChange={onChange} />;
    case "tech-stack":
      return <TechStackEditor data={section.data} onChange={onChange} />;
    case "features":
      return <FeaturesEditor data={section.data} onChange={onChange} />;
    case "installation":
      return <InstructionsEditor data={section.data} onChange={onChange} />;
    case "usage":
      return <UsageEditor data={section.data} onChange={onChange} />;
    case "api-table":
      return <ApiTableEditor data={section.data} onChange={onChange} />;
    case "screenshots":
      return <ScreenshotsEditor data={section.data} onChange={onChange} />;
    case "mermaid":
      return <MermaidEditor data={section.data} onChange={onChange} />;
    case "contributing-license":
      return <LicenseEditor data={section.data} onChange={onChange} />;
    default:
      return (
        <div className="text-sm text-zinc-500 italic">
          No editor available for section type: {section.type}
        </div>
      );
  }
};
