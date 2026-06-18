import * as React from "react";
import { Copy, Eye, Code as CodeIcon, Split, Check } from "lucide-react";
import { marked } from "marked";
import { Button } from "../ui/Button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/Tabs";

interface PreviewPanelProps {
  markdown: string;
  isDarkMode: boolean;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ markdown, isDarkMode }) => {
  const [activeTab, setActiveTab] = React.useState<string>("preview");
  const [copied, setCopied] = React.useState(false);
  const [html, setHtml] = React.useState<string>("");

  // Compile Markdown to HTML synchronously
  React.useEffect(() => {
    try {
      const rawHtml = marked.parse(markdown) as string;
      
      // Preprocess HTML to map mermaid code blocks to a class format mermaid can target
      const formattedHtml = rawHtml.replace(
        /<pre><code class="language-mermaid">([\s\S]*?)<\/code><\/pre>/g,
        (_, code) => `<pre class="mermaid">${code.trim()}</pre>`
      );
      
      setHtml(formattedHtml);
    } catch (error) {
      console.error("Markdown compilation error:", error);
      setHtml("<p class='text-red-500'>Error parsing Markdown</p>");
    }
  }, [markdown]);

  // Client-side Mermaid rendering compilation
  React.useEffect(() => {
    if (!html) return;

    const renderMermaid = async () => {
      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default;
        
        mermaid.initialize({
          startOnLoad: false,
          theme: isDarkMode ? "dark" : "default",
          securityLevel: "loose",
          fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
          flowchart: {
            htmlLabels: true,
          },
          themeVariables: {
            background: isDarkMode ? "#09090b" : "#ffffff",
            primaryColor: isDarkMode ? "#3f3f46" : "#f4f4f5",
            primaryTextColor: isDarkMode ? "#f4f4f5" : "#18181b",
            primaryBorderColor: isDarkMode ? "#27272a" : "#e4e4e7",
            lineColor: isDarkMode ? "#71717a" : "#a1a1aa",
            secondaryColor: isDarkMode ? "#27272a" : "#f4f4f5",
            tertiaryColor: isDarkMode ? "#18181b" : "#ffffff",
          },
        });

        // Run mermaid on all elements with class .mermaid
        const nodes = document.querySelectorAll<HTMLElement>(".mermaid");
        if (nodes.length > 0) {
          // Reset processed state for new compiles
          nodes.forEach((node) => {
            node.removeAttribute("data-processed");
          });
          
          await mermaid.run({
            nodes: Array.from(nodes) as HTMLElement[],
          });
        }
      } catch (err) {
        console.warn("Mermaid compile warning:", err);
      }
    };

    const timer = setTimeout(renderMermaid, 200);
    return () => clearTimeout(timer);
  }, [html, isDarkMode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-61px)] bg-white dark:bg-zinc-950 overflow-hidden">
      {/* Panel header tabs switcher */}
      <div className="px-6 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/20 dark:bg-zinc-950/20">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
          <TabsList>
            <TabsTrigger value="preview" className="flex items-center gap-1.5 cursor-pointer">
              <Eye className="h-3.5 w-3.5" />
              <span>Preview</span>
            </TabsTrigger>
            <TabsTrigger value="raw" className="flex items-center gap-1.5 cursor-pointer">
              <CodeIcon className="h-3.5 w-3.5" />
              <span>Markdown</span>
            </TabsTrigger>
            <TabsTrigger value="split" className="hidden lg:flex items-center gap-1.5 cursor-pointer">
              <Split className="h-3.5 w-3.5" />
              <span>Split View</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {activeTab !== "preview" && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopy}
            className="flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-500">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Raw</span>
              </>
            )}
          </Button>
        )}
      </div>

      {/* Content Canvas */}
      <div className="flex-1 overflow-y-auto p-6 bg-zinc-50/20 dark:bg-zinc-950/40">
        {activeTab === "preview" && (
          <div className="max-w-3xl mx-auto bg-white dark:bg-zinc-950 p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm min-h-full">
            <div
              className="markdown-body dark:markdown-body-dark"
              dangerouslySetInnerHTML={{ __html: html || "<p class='text-zinc-400 italic'>No content to display.</p>" }}
            />
          </div>
        )}

        {activeTab === "raw" && (
          <div className="max-w-3xl mx-auto h-full flex flex-col">
            <textarea
              readOnly
              value={markdown}
              className="w-full flex-1 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-xs leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-zinc-700 min-h-[450px]"
            />
          </div>
        )}

        {activeTab === "split" && (
          <div className="h-full flex gap-6">
            {/* Raw Code Editor */}
            <div className="w-1/2 flex flex-col h-full">
              <textarea
                readOnly
                value={markdown}
                className="w-full flex-1 p-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 font-mono text-xs leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-zinc-700 h-full"
              />
            </div>
            {/* Compiled HTML preview */}
            <div className="w-1/2 overflow-y-auto bg-white dark:bg-zinc-950 p-6 rounded-lg border border-zinc-200 dark:border-zinc-800 shadow-sm h-full">
              <div
                className="markdown-body"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
