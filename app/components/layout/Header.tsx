import * as React from "react";
import { Copy, Download, Moon, Sun, RefreshCw, Layers, LayoutTemplate, HelpCircle } from "lucide-react";
import { Button } from "../ui/Button";
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../ui/Dialog";
import { PRESET_TEMPLATES } from "../../templates/presets";

interface HeaderProps {
  onLoadTemplate: (key: string) => void;
  onCopyMarkdown: () => void;
  onDownloadReadme: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onLoadTemplate,
  onCopyMarkdown,
  onDownloadReadme,
  isDarkMode,
  toggleDarkMode,
  onReset,
}) => {
  const [isTemplateModalOpen, setIsTemplateModalOpen] = React.useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = React.useState(false);

  const handleSelectTemplate = (key: string) => {
    onLoadTemplate(key);
    setIsTemplateModalOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80 px-6 py-3 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-500/10">
            R
          </div>
          <div>
            <h1 className="text-base font-bold text-zinc-900 dark:text-zinc-50 leading-none">
              README Architect
            </h1>
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
              GitHub Readme Builder
            </span>
          </div>
          
          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 mx-1.5 hidden md:block" />
          
          {/* Candidate Info */}
          <div className="hidden md:flex flex-col text-[10px] leading-tight">
            <span className="font-bold text-zinc-800 dark:text-zinc-200">Jayesh Sharma</span>
            <a href="mailto:jayesh2005sharma@gmail.com" className="text-zinc-500 hover:text-violet-500 dark:text-zinc-400 transition-colors">
              jayesh2005sharma@gmail.com
            </a>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Assignment Link */}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-indigo-50 px-3 text-xs font-semibold text-indigo-700 hover:bg-indigo-100 transition-colors dark:bg-indigo-950/30 dark:text-indigo-300 dark:hover:bg-indigo-950/70 border border-indigo-100 dark:border-indigo-900 select-none cursor-pointer"
          >
            🚀 Build for Digital Heroes
          </a>

          {/* Templates load dialog trigger */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsTemplateModalOpen(true)}
            className="flex items-center gap-1.5"
          >
            <LayoutTemplate className="h-4 w-4 text-violet-500" />
            <span className="hidden sm:inline">Load Template</span>
          </Button>

          {/* Reset button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsResetConfirmOpen(true)}
            className="text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <RefreshCw className="h-4 w-4" />
            <span className="hidden md:inline ml-1.5">Reset</span>
          </Button>

          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800 mx-1" />

          {/* Theme switcher */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="h-8 w-8 rounded-full"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="h-4 w-4 text-yellow-500" /> : <Moon className="h-4 w-4 text-zinc-600" />}
          </Button>

          {/* Copy-to-clipboard */}
          <Button
            variant="secondary"
            size="sm"
            onClick={onCopyMarkdown}
            className="flex items-center gap-1.5 font-medium cursor-pointer"
          >
            <Copy className="h-4 w-4" />
            <span>Copy</span>
          </Button>

          {/* Download MD */}
          <Button
            variant="default"
            size="sm"
            onClick={onDownloadReadme}
            className="flex items-center gap-1.5 font-medium cursor-pointer shadow-sm shadow-violet-500/5"
          >
            <Download className="h-4 w-4" />
            <span>Download</span>
          </Button>
        </div>
      </header>

      {/* Templates Selection Dialog */}
      <Dialog isOpen={isTemplateModalOpen} onClose={() => setIsTemplateModalOpen(false)}>
        <DialogHeader>
          <DialogTitle>Load README Preset Template</DialogTitle>
          <DialogDescription>
            Choose a boilerplate preset to populate your README layout. 
            <span className="text-red-500 dark:text-red-400 block font-semibold mt-2">
              ⚠️ Warning: Loading a template will overwrite your current draft.
            </span>
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-3 py-4">
          {Object.entries(PRESET_TEMPLATES).map(([key, template]) => (
            <button
              key={key}
              onClick={() => handleSelectTemplate(key)}
              className="flex flex-col items-start text-left p-3 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors group select-none cursor-pointer"
            >
              <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-violet-500 transition-colors">
                {template.name}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {template.description}
              </div>
            </button>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsTemplateModalOpen(false)}>
            Cancel
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Reset Confirmation Dialog */}
      <Dialog isOpen={isResetConfirmOpen} onClose={() => setIsResetConfirmOpen(false)}>
        <DialogHeader>
          <DialogTitle>Reset Current Canvas?</DialogTitle>
          <DialogDescription>
            Are you sure you want to clear your current progress and reset the editor back to a blank canvas? This action is irreversible.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="mt-4">
          <Button variant="outline" onClick={() => setIsResetConfirmOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              onReset();
              setIsResetConfirmOpen(false);
            }}
          >
            Clear Canvas
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
};
