import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input, Textarea, Label } from "../ui/Input";
import { Button } from "../ui/Button";

interface UsageEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

export const UsageEditor: React.FC<UsageEditorProps> = ({ data, onChange }) => {
  const description = data.description || "";
  const steps = data.steps || [];

  const updateField = (key: string, value: any) => {
    onChange({ ...data, [key]: value });
  };

  const updateStep = (index: number, field: string, value: any) => {
    const newSteps = [...steps];
    newSteps[index] = { ...newSteps[index], [field]: value };
    onChange({ ...data, steps: newSteps });
  };

  const addStep = () => {
    const newStep = { title: "Usage Example", desc: "Brief description of this use-case", code: "", gifUrl: "" };
    onChange({ ...data, steps: [...steps, newStep] });
  };

  const removeStep = (index: number) => {
    const newSteps = steps.filter((_: any, idx: number) => idx !== index);
    onChange({ ...data, steps: newSteps });
  };

  return (
    <div className="space-y-5">
      {/* General Description */}
      <div className="space-y-1.5">
        <Label htmlFor="usage-desc">General Usage Description</Label>
        <Textarea
          id="usage-desc"
          value={description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Brief intro on how to run or use the application..."
          rows={2}
        />
      </div>

      {/* Usage steps list */}
      <div className="space-y-3">
        <Label>Usage Examples / Steps</Label>
        {steps.length === 0 ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 italic text-center py-3 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No usage examples added yet. Click &quot;Add Usage Example&quot; to begin.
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

              {/* Title */}
              <div className="space-y-1 pr-10">
                <Label className="text-[10px]">Example Title</Label>
                <Input
                  value={step.title || ""}
                  onChange={(e) => updateStep(index, "title", e.target.value)}
                  placeholder="e.g. Basic Authentication Query"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <Label className="text-[10px]">Description</Label>
                <Textarea
                  value={step.desc || ""}
                  onChange={(e) => updateStep(index, "desc", e.target.value)}
                  placeholder="Explain how this code block or action behaves..."
                  rows={2}
                />
              </div>

              {/* Code block */}
              <div className="space-y-1">
                <Label className="text-[10px]">Code Snippet</Label>
                <Textarea
                  value={step.code || ""}
                  onChange={(e) => updateStep(index, "code", e.target.value)}
                  placeholder="// Add code here..."
                  className="font-mono text-xs"
                  rows={4}
                />
              </div>

              {/* Demo gif url */}
              <div className="space-y-1">
                <Label className="text-[10px]">Demo GIF or image URL (Optional)</Label>
                <Input
                  value={step.gifUrl || ""}
                  onChange={(e) => updateStep(index, "gifUrl", e.target.value)}
                  placeholder="https://example.com/demo.gif"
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
        <Plus className="h-4 w-4" /> Add Usage Example
      </Button>
    </div>
  );
};
