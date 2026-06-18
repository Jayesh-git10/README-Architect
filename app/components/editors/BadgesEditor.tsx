import * as React from "react";
import { Plus, Trash2, ShieldAlert } from "lucide-react";
import { Input, Label, Select } from "../ui/Input";
import { Button } from "../ui/Button";

interface BadgesEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

const BADGE_COLORS = [
  { value: "brightgreen", label: "Bright Green" },
  { value: "green", label: "Green" },
  { value: "yellowgreen", label: "Yellow Green" },
  { value: "yellow", label: "Yellow" },
  { value: "orange", label: "Orange" },
  { value: "red", label: "Red" },
  { value: "blue", label: "Blue" },
  { value: "lightgrey", label: "Light Gray" },
  { value: "important", label: "Important" },
  { value: "informational", label: "Informational" },
  { value: "success", label: "Success" },
  { value: "critical", label: "Critical" },
  { value: "950", label: "Dark Gray" },
  { value: "black", label: "Black" },
  { value: "blueviolet", label: "Violet" },
];

const BADGE_STYLES = [
  { value: "flat", label: "Flat" },
  { value: "flat-square", label: "Flat Square" },
  { value: "plastic", label: "Plastic" },
  { value: "for-the-badge", label: "For the Badge" },
  { value: "social", label: "Social (Follow)" },
];

export const BadgesEditor: React.FC<BadgesEditorProps> = ({ data, onChange }) => {
  const items = data.items || [];

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    const newItem = { label: "Badge Label", value: "Status", color: "blue", style: "flat-square", link: "" };
    onChange({ ...data, items: [...items, newItem] });
  };

  const addPreset = (label: string, val: string, col: string) => {
    const newItem = { label, value: val, color: col, style: "flat-square", link: "" };
    onChange({ ...data, items: [...items, newItem] });
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_: any, idx: number) => idx !== index);
    onChange({ ...data, items: newItems });
  };

  return (
    <div className="space-y-4">
      {/* Preset Badges Toolbar */}
      <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-2">
        <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider flex items-center gap-1.5 select-none">
          <ShieldAlert className="h-3.5 w-3.5" /> Quick Presets
        </h4>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addPreset("Version", "v1.0.0", "blue")}
          >
            🏷️ Version
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addPreset("License", "MIT", "green")}
          >
            📄 License
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addPreset("PRs", "welcome", "brightgreen")}
          >
            🤝 PRs Welcome
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addPreset("Build", "passing", "success")}
          >
            ✅ Build Passing
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => addPreset("Coverage", "92%", "brightgreen")}
          >
            📊 Coverage
          </Button>
        </div>
      </div>

      {/* Badges List */}
      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 italic text-center py-4 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No badges added yet. Click &quot;Add Custom Badge&quot; or use a preset above!
          </p>
        ) : (
          items.map((item: any, index: number) => (
            <div
              key={index}
              className="p-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg flex flex-col gap-3 relative group"
            >
              {/* Badge Preview */}
              <div className="absolute top-3 right-3 flex items-center gap-2">
                <img
                  src={`https://img.shields.io/badge/${encodeURIComponent(item.label || "Badge")}-${encodeURIComponent(item.value || "Status")}-${item.color || "blue"}?style=${item.style || "flat"}`}
                  alt="Badge preview"
                  className="h-5 object-contain select-none pointer-events-none"
                />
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

              {/* Form Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-6 md:pt-0">
                <div className="space-y-1">
                  <Label className="text-[10px]">Label</Label>
                  <Input
                    value={item.label || ""}
                    onChange={(e) => updateItem(index, "label", e.target.value)}
                    placeholder="e.g. Build"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Value</Label>
                  <Input
                    value={item.value || ""}
                    onChange={(e) => updateItem(index, "value", e.target.value)}
                    placeholder="e.g. passing"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Color</Label>
                  <Select
                    value={item.color || "blue"}
                    onChange={(e) => updateItem(index, "color", e.target.value)}
                    options={BADGE_COLORS}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Style</Label>
                  <Select
                    value={item.style || "flat"}
                    onChange={(e) => updateItem(index, "style", e.target.value)}
                    options={BADGE_STYLES}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <Label className="text-[10px]">Redirect Link (Optional)</Label>
                <Input
                  value={item.link || ""}
                  onChange={(e) => updateItem(index, "link", e.target.value)}
                  placeholder="e.g. https://github.com/myusername/myrepo/actions"
                />
              </div>
            </div>
          ))
        )}
      </div>

      <Button type="button" onClick={addItem} className="w-full flex items-center justify-center gap-1.5">
        <Plus className="h-4 w-4" /> Add Custom Badge
      </Button>
    </div>
  );
};
