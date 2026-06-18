import * as React from "react";
import {
  Menu,
  ChevronDown,
  ChevronUp,
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown,
  Heading,
  Layers,
  Wrench,
  Sparkles,
  Play,
  Table,
  Image as ImageIcon,
  Activity,
  Award,
  BookOpen,
} from "lucide-react";
import { Button } from "../ui/Button";
import { READMESection, SectionType } from "../../types";

interface SidebarProps {
  sections: READMESection[];
  onUpdateSections: (sections: READMESection[]) => void;
  onUpdateSectionData: (id: string, data: any) => void;
  children: (section: READMESection) => React.ReactNode;
}

const SECTION_TEMPLATES: Record<
  SectionType,
  { title: string; icon: any; defaultData: any; description: string }
> = {
  "project-info": {
    title: "Project Header",
    icon: Heading,
    defaultData: { title: "New Project", subtitle: "A short descriptive sentence...", logoAlign: "left", logoSize: "100" },
    description: "Title, description, logo and live website/demo badges.",
  },
  badges: {
    title: "Shields Badges",
    icon: Award,
    defaultData: { items: [{ label: "License", value: "MIT", color: "green", style: "flat-square" }] },
    description: "Visual status, version, test, or deploy shields badges.",
  },
  "tech-stack": {
    title: "Technology Stack",
    icon: Wrench,
    defaultData: { displayStyle: "badges", categories: [{ name: "Technologies", items: ["React", "TypeScript", "Tailwind CSS"] }] },
    description: "Search and select tech badges or create clean tables.",
  },
  features: {
    title: "Features List",
    icon: Sparkles,
    defaultData: { displayStyle: "list", items: [{ title: "Awesome feature", desc: "Allows rapid custom editing.", icon: "⚡" }] },
    description: "Highlight key advantages with bullet styles and emojis.",
  },
  installation: {
    title: "Getting Started",
    icon: Play,
    defaultData: { prerequisites: "", steps: [{ title: "Install dependencies", cmd: "npm install" }], envVars: "" },
    description: "Installation prerequisites, CLI commands, and env configuration.",
  },
  usage: {
    title: "Usage Guide",
    icon: BookOpen,
    defaultData: { description: "General instructions...", steps: [{ title: "Run locally", code: "npm run dev" }] },
    description: "Walkthrough instructions, scripts, and demo screenshots.",
  },
  "api-table": {
    title: "API Endpoint Reference",
    icon: Table,
    defaultData: { endpoints: [{ method: "GET", path: "/api/v1/health", desc: "Returns service status", request: "", response: "200 OK" }] },
    description: "Neat markdown tables list detailing REST/GraphQL endpoints.",
  },
  screenshots: {
    title: "Screenshots & Demos",
    icon: ImageIcon,
    defaultData: { layout: "list", items: [] },
    description: "Align visual layout grids of desktop/mobile app views.",
  },
  mermaid: {
    title: "Mermaid Architecture Diagram",
    icon: Activity,
    defaultData: { chartType: "flowchart", syntax: "graph TD\n    A[Start] --> B[Success]" },
    description: "Build native GitHub flowchart flow diagram graphics.",
  },
  "contributing-license": {
    title: "Contributing & License",
    icon: Layers,
    defaultData: { contributingText: "Pull requests are welcome!", licenseType: "MIT", licenseText: "" },
    description: "License terms, credits, and contribution pipelines.",
  },
};

export const Sidebar: React.FC<SidebarProps> = ({
  sections,
  onUpdateSections,
  onUpdateSectionData,
  children,
}) => {
  const [showAddSection, setShowAddSection] = React.useState(false);
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);

  // Add a new section
  const addSection = (type: SectionType) => {
    const template = SECTION_TEMPLATES[type];
    const uniqueId = `sec-${type}-${Math.random().toString(36).substring(2, 9)}`;
    const newSection: READMESection = {
      id: uniqueId,
      type,
      title: template.title,
      isOpen: true,
      data: JSON.parse(JSON.stringify(template.defaultData)),
    };
    onUpdateSections([...sections, newSection]);
    setShowAddSection(false);

    // Scroll to the newly added section in the editor
    setTimeout(() => {
      document.getElementById(uniqueId)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  // Delete section
  const deleteSection = (id: string) => {
    onUpdateSections(sections.filter((s) => s.id !== id));
  };

  // Reordering helpers (Up / Down)
  const moveSection = (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= sections.length) return;

    const reordered = [...sections];
    const temp = reordered[index];
    reordered[index] = reordered[targetIndex];
    reordered[targetIndex] = temp;
    onUpdateSections(reordered);
  };

  // Expand / collapse section editor panel
  const toggleOpenSection = (id: string) => {
    onUpdateSections(
      sections.map((s) => (s.id === id ? { ...s, isOpen: !s.isOpen } : s))
    );
  };

  // HTML5 Drag and Drop event handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
    // Set a class to the element during drag
    e.currentTarget.classList.add("opacity-50");
  };

  const handleDragEnd = (e: React.DragEvent) => {
    setDraggedIndex(null);
    e.currentTarget.classList.remove("opacity-50");
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    
    // Swap sections array visually while dragging
    const reordered = [...sections];
    const temp = reordered[draggedIndex];
    reordered[draggedIndex] = reordered[index];
    reordered[index] = temp;
    
    onUpdateSections(reordered);
    setDraggedIndex(index);
  };

  return (
    <div className="w-full lg:w-[480px] border-r border-zinc-200 bg-zinc-50/40 dark:border-zinc-800 dark:bg-zinc-950/20 flex flex-col h-[calc(100vh-61px)] flex-shrink-0">
      {/* Sidebar Header */}
      <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-white dark:bg-zinc-950">
        <div>
          <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">README Blueprint</h2>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">Drag to reorder or expand to customize</p>
        </div>

        <Button
          variant={showAddSection ? "secondary" : "default"}
          size="sm"
          onClick={() => setShowAddSection(!showAddSection)}
          className="flex items-center gap-1"
        >
          <Plus className="h-4 w-4" />
          <span>Add Section</span>
        </Button>
      </div>

      {/* Editor Main Canvas */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* ADD SECTION POPUP PANEL */}
        {showAddSection && (
          <div className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm space-y-3 animate-in fade-in duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-zinc-100 dark:border-zinc-900">
              <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 select-none">
                Select Section Type to Add
              </span>
              <button
                onClick={() => setShowAddSection(false)}
                className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 select-none cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-1">
              {(Object.keys(SECTION_TEMPLATES) as SectionType[]).map((type) => {
                const item = SECTION_TEMPLATES[type];
                const Icon = item.icon;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => addSection(type)}
                    className="flex items-start gap-3 p-2.5 rounded-lg border border-zinc-150 bg-zinc-50/50 hover:bg-zinc-100 dark:border-zinc-900 dark:bg-zinc-900/40 dark:hover:bg-zinc-900/90 transition-colors text-left group select-none cursor-pointer"
                  >
                    <div className="mt-0.5 p-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 group-hover:text-violet-500 transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 group-hover:text-violet-500 transition-colors">
                        {item.title}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400 leading-normal">
                        {item.description}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ACTIVE SECTIONS ACCORDION LIST */}
        {sections.length === 0 ? (
          <div className="h-40 flex flex-col items-center justify-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-lg p-6 text-center">
            <Layers className="h-8 w-8 text-zinc-400 dark:text-zinc-600 mb-2" />
            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Your README is empty</p>
            <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1 max-w-[200px]">
              Load a preset template above or click &quot;Add Section&quot; to begin compiling details.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {sections.map((section, index) => {
              const template = SECTION_TEMPLATES[section.type] || { icon: Layers };
              const Icon = template.icon;

              return (
                <div
                  key={section.id}
                  id={section.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, index)}
                  onDragEnd={handleDragEnd}
                  onDragOver={(e) => handleDragOver(e, index)}
                  className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-sm transition-all focus-within:ring-1 focus-within:ring-violet-500/30"
                >
                  {/* Accordion header */}
                  <div className="flex items-center justify-between p-3 border-b border-zinc-100 dark:border-zinc-900 group">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* Drag handle icon */}
                      <div className="cursor-grab text-zinc-400 hover:text-zinc-600 dark:text-zinc-600 dark:hover:text-zinc-400 select-none p-1">
                        <Menu className="h-4 w-4" />
                      </div>

                      <div className="p-1 rounded bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300">
                        <Icon className="h-4 w-4" />
                      </div>

                      <span
                        className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 cursor-pointer select-none truncate hover:text-violet-500"
                        onClick={() => toggleOpenSection(section.id)}
                      >
                        {section.data.title || section.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      {/* Arrow reorder controls (mobile / accessibility safety) */}
                      <button
                        type="button"
                        onClick={() => moveSection(index, "up")}
                        disabled={index === 0}
                        className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 disabled:opacity-30 select-none cursor-pointer"
                        title="Move Up"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSection(index, "down")}
                        disabled={index === sections.length - 1}
                        className="p-1 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 disabled:opacity-30 select-none cursor-pointer"
                        title="Move Down"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>

                      <div className="w-px h-3 bg-zinc-200 dark:bg-zinc-800 mx-1" />

                      {/* Delete section */}
                      <button
                        type="button"
                        onClick={() => deleteSection(section.id)}
                        className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-950/30 text-red-500 transition-colors select-none cursor-pointer"
                        title="Remove Section"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Accordion body (form editor) */}
                  {section.isOpen && (
                    <div className="p-4 border-t border-zinc-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 animate-in slide-in-from-top-1 duration-200">
                      {children(section)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
