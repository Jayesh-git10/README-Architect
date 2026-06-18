"use client";

import * as React from "react";
import { ToastProvider, useToast } from "./components/ui/Toast";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import { PreviewPanel } from "./components/layout/PreviewPanel";
import { SectionEditor } from "./components/editors/SectionEditor";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { generateMarkdown } from "./utils/markdownGenerator";
import { PRESET_TEMPLATES } from "./templates/presets";
import { READMESection } from "./types";

function DashboardContent() {
  const { toast } = useToast();
  
  // Default template on first load
  const defaultSections = PRESET_TEMPLATES.saas.sections;

  // Persisted state sections list
  const [sections, setSections] = useLocalStorage<READMESection[]>(
    "readme_architect_sections",
    defaultSections
  );

  // Theme state
  const [isDarkMode, setIsDarkMode] = useLocalStorage<boolean>(
    "readme_architect_theme",
    true // default to dark mode for premium SaaS feel
  );

  // Sync theme with HTML document element
  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Load a template
  const handleLoadTemplate = (key: string) => {
    const template = PRESET_TEMPLATES[key];
    if (template) {
      setSections(JSON.parse(JSON.stringify(template.sections)));
      toast("Template Loaded!", `Loaded the ${template.name} preset outline.`, "success");
      triggerConfetti();
    }
  };

  // Reset to default minimal template
  const handleReset = () => {
    const defaultOutline: READMESection[] = [
      {
        id: "sec-info-new",
        type: "project-info",
        title: "Project Header",
        isOpen: true,
        data: {
          title: "My Project",
          subtitle: "A short descriptive sentence about what this project accomplishes.",
          logoAlign: "left",
          logoSize: "100",
        },
      },
    ];
    setSections(defaultOutline);
    toast("Canvas Reset Completed", "Cleared editor sections back to default draft.", "info");
  };

  // Trigger party confetti blast
  const triggerConfetti = () => {
    import("canvas-confetti")
      .then((m) => {
        const confetti = m.default;
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.8 },
          colors: ["#8b5cf6", "#6366f1", "#4f46e5", "#ec4899"],
        });
      })
      .catch((err) => console.log("Confetti load error:", err));
  };

  // Copy Markdown to Clipboard
  const handleCopy = async () => {
    const markdown = generateMarkdown(sections);
    try {
      await navigator.clipboard.writeText(markdown);
      toast("Copied to Clipboard!", "The raw README.md markdown has been copied.", "success");
      triggerConfetti();
    } catch (err) {
      toast("Copy failed", "Please copy manually from the Markdown panel.", "error");
    }
  };

  // Download README.md
  const handleDownload = () => {
    const markdown = generateMarkdown(sections);
    try {
      const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "README.md");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast("Downloaded Successfully!", "Your README.md file is saved to your computer.", "success");
      triggerConfetti();
    } catch (err) {
      toast("Download failed", "Could not export markdown file.", "error");
    }
  };

  // Update data inside a specific section
  const handleUpdateSectionData = (id: string, newData: any) => {
    setSections(
      sections.map((s) => (s.id === id ? { ...s, data: newData } : s))
    );
  };

  // Generate markdown stream
  const generatedMarkdown = React.useMemo(() => {
    return generateMarkdown(sections);
  }, [sections]);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-white dark:bg-zinc-950">
      {/* Top Navbar */}
      <Header
        onLoadTemplate={handleLoadTemplate}
        onCopyMarkdown={handleCopy}
        onDownloadReadme={handleDownload}
        isDarkMode={isDarkMode}
        toggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onReset={handleReset}
      />

      {/* Main Panels layout */}
      <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
        {/* Left Side: Sidebar Visual Outline */}
        <Sidebar
          sections={sections}
          onUpdateSections={setSections}
          onUpdateSectionData={handleUpdateSectionData}
        >
          {(section) => (
            <SectionEditor
              section={section}
              onChange={(newData) => handleUpdateSectionData(section.id, newData)}
            />
          )}
        </Sidebar>

        {/* Right Side: Live Visual Preview */}
        <PreviewPanel markdown={generatedMarkdown} isDarkMode={isDarkMode} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ToastProvider>
      <DashboardContent />
    </ToastProvider>
  );
}
