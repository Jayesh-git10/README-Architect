import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input, Label, Select } from "../ui/Input";
import { Button } from "../ui/Button";

interface ScreenshotsEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

export const ScreenshotsEditor: React.FC<ScreenshotsEditorProps> = ({ data, onChange }) => {
  const items = data.items || [];
  const layout = data.layout || "list";

  const updateLayout = (val: string) => {
    onChange({ ...data, layout: val });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    const newItem = { url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80", caption: "App main view description", width: "100%" };
    onChange({ ...data, items: [...items, newItem] });
  };

  const removeItem = (index: number) => {
    const newItems = items.filter((_: any, idx: number) => idx !== index);
    onChange({ ...data, items: newItems });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5 max-w-sm">
        <Label htmlFor="screen-layout">Screenshot Layout Alignment</Label>
        <Select
          id="screen-layout"
          value={layout}
          onChange={(e) => updateLayout(e.target.value)}
          options={[
            { value: "list", label: "Single Vertical List (Full Width)" },
            { value: "grid", label: "Side-by-Side Grid (Two Columns)" },
          ]}
        />
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 italic text-center py-4 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No screenshots added yet. Click &quot;Add Image / Demo&quot; to build your screenshots gallery.
          </p>
        ) : (
          items.map((item: any, index: number) => (
            <div
              key={index}
              className="p-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg space-y-3 relative group"
            >
              <div className="absolute top-3 right-3 flex items-center gap-3">
                {item.url && (
                  <img
                    src={item.url}
                    alt="Quick thumbnail preview"
                    className="h-10 w-16 object-cover rounded border border-zinc-200 dark:border-zinc-800 select-none"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                    }}
                  />
                )}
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

              <div className="space-y-1 pr-16">
                <Label className="text-[10px]">Image or GIF URL</Label>
                <Input
                  value={item.url || ""}
                  onChange={(e) => updateItem(index, "url", e.target.value)}
                  placeholder="https://example.com/screenshot.png"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="space-y-1 md:col-span-2">
                  <Label className="text-[10px]">Caption / Label</Label>
                  <Input
                    value={item.caption || ""}
                    onChange={(e) => updateItem(index, "caption", e.target.value)}
                    placeholder="e.g. Dashboard view with active filters"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Display Width (px or %)</Label>
                  <Input
                    value={item.width || "100%"}
                    onChange={(e) => updateItem(index, "width", e.target.value)}
                    placeholder="e.g. 100% or 600"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Button type="button" onClick={addItem} className="w-full flex items-center justify-center gap-1.5">
        <Plus className="h-4 w-4" /> Add Image / Demo
      </Button>
    </div>
  );
};
