import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input, Textarea, Label } from "../ui/Input";
import { Button } from "../ui/Button";

interface InstructionsEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

export const InstructionsEditor: React.FC<InstructionsEditorProps> = ({ data, onChange }) => {
  const prerequisites = data.prerequisites || "";
  const steps = data.steps || [];
  const envVars = data.envVars || "";

  const updateField = (key: string, value: any) => {
    onChange({ ...data, [key]: value });
  };

  const updateStep = (index: number, field: string, value: any) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    onChange({ ...data, steps: newSteps });
  };

  const addStep = () => {
    const newStep = { title: "Step Description", cmd: "npm run start" };
    onChange({ ...data, steps: [...steps, newStep] });
  };

  const removeStep = (index: number) => {
    const newSteps = steps.filter((_: any, idx: number) => idx !== index);
    onChange({ ...data, steps: newSteps });
  };

  return (
    <div className="space-y-5">
      {/* Prerequisites */}
      <div className="space-y-1.5">
        <Label htmlFor="install-prereq">Prerequisites</Label>
        <Input
          id="install-prereq"
          value={prerequisites}
          onChange={(e) => updateField("prerequisites", e.target.value)}
          placeholder="e.g. Node.js v18+, Docker desktop"
        />
      </div>

      {/* Installation steps list */}
      <div className="space-y-3">
        <Label>Installation Steps</Label>
        {steps.length === 0 ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 italic text-center py-3 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No installation steps added. Click &quot;Add Setup Step&quot; to begin.
          </p>
        ) : (
          steps.map((step: any, index: number) => (
            <div
              key={index}
              className="p-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg space-y-3 relative group"
            >
              <div className="absolute top-3 right-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  onClick={() => removeStep(index)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="space-y-1 pr-10">
                <Label className="text-[10px]">Step {index + 1}: Title</Label>
                <Input
                  value={step.title || ""}
                  onChange={(e) => updateStep(index, "title", e.target.value)}
                  placeholder="e.g. Install packages"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-[10px]">Command Line Script</Label>
                <Textarea
                  value={step.cmd || ""}
                  onChange={(e) => updateStep(index, "cmd", e.target.value)}
                  placeholder="e.g. npm install"
                  className="font-mono text-xs"
                  rows={2}
                />
              </div>
            </div>
          ))
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={addStep}
        className="w-full flex items-center justify-center gap-1.5"
      >
        <Plus className="h-4 w-4" /> Add Setup Step
      </Button>

      {/* Env Vars block */}
      <div className="space-y-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <Label htmlFor="install-env">Environment Configuration Code Block (.env)</Label>
        <Textarea
          id="install-env"
          value={envVars}
          onChange={(e) => updateField("envVars", e.target.value)}
          placeholder="PORT=3000&#10;DATABASE_URL=mongodb://..."
          className="font-mono text-xs"
          rows={4}
        />
      </div>
    </div>
  );
};
