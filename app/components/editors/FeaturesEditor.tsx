import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input, Textarea, Label, Select } from "../ui/Input";
import { Button } from "../ui/Button";

interface FeaturesEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

export const FeaturesEditor: React.FC<FeaturesEditorProps> = ({ data, onChange }) => {
  const items = data.items || [];
  const displayStyle = data.displayStyle || "list";

  const updateStyle = (style: string) => {
    onChange({ ...data, displayStyle: style });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    const newItem = { title: "Feature Title", desc: "Feature description detailing the utility.", icon: "⚡" };
    onChange({ ...data, items: [...items, newItem] });
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_: any, idx: number) => idx !== index);
    onChange({ ...data, items: newItems });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5 max-w-sm">
        <Label htmlFor="features-style">Features Layout Style</Label>
        <Select
          id="features-style"
          value={displayStyle}
          onChange={(e) => updateStyle(e.target.value)}
          options={[
            { value: "list", label: "Clean Bullet List with Emojis" },
            { value: "cards", label: "Structured Grid Table (Side-by-side)" },
            { value: "table", label: "HTML Details Block (Chevron lists)" },
          ]}
        />
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 italic text-center py-4 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No features added yet. Click &quot;Add Feature Item&quot; to build your features list.
          </p>
        ) : (
          items.map((item: any, index: number) => (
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
                  onClick={() => removeItem(index)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              <div className="grid grid-cols-[60px_1fr] gap-3 pt-6 md:pt-0">
                <div className="space-y-1">
                  <Label className="text-[10px]">Emoji</Label>
                  <Input
                    value={item.icon || ""}
                    onChange={(e) => updateItem(index, "icon", e.target.value)}
                    placeholder="⚡"
                    className="text-center font-bold px-1"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Feature Title</Label>
                  <Input
                    value={item.title || ""}
                    onChange={(e) => updateItem(index, "title", e.target.value)}
                    placeholder="e.g. Server-Side Rendering"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-[10px]">Feature Description</Label>
                <Textarea
                  value={item.desc || ""}
                  onChange={(e) => updateItem(index, "desc", e.target.value)}
                  placeholder="Explain what makes this feature useful..."
                  rows={2}
                />
              </div>
            </div>
          ))
        )}
      </div>

      <Button type="button" onClick={addItem} className="w-full flex items-center justify-center gap-1.5">
        <Plus className="h-4 w-4" /> Add Feature Item
      </Button>
    </div>
  );
};
