import * as React from "react";
import { Plus, Trash2, X, Sparkles, FolderPlus } from "lucide-react";
import { Input, Label, Select } from "../ui/Input";
import { Button } from "../ui/Button";

interface TechStackEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

const PRESET_SUGGESTIONS = {
  Frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript", "Vue", "Svelte", "Angular", "Recharts", "Figma"],
  Backend: ["Node.js", "Express", "Python", "Go", "Rust", "FastAPI", "Django", "Java", "Spring Boot", "C#", "Ruby on Rails", "PHP", "Laravel"],
  Database: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis", "Prisma", "GraphQL", "Supabase", "Firebase"],
  DevOps: ["Docker", "Kubernetes", "AWS", "Google Cloud", "Vercel", "Netlify", "GitHub Actions", "Git", "Webpack", "Vite", "Stripe API"],
};

export const TechStackEditor: React.FC<TechStackEditorProps> = ({ data, onChange }) => {
  const categories = data.categories || [];
  const displayStyle = data.displayStyle || "badges";
  const [searchTerm, setSearchTerm] = React.useState<Record<number, string>>({});

  const updateStyle = (style: string) => {
    onChange({ ...data, displayStyle: style });
  };

  const updateCategoryName = (catIndex: number, newName: string) => {
    const newCats = [...categories];
    newCats[catIndex] = { ...newCats[catIndex], name: newName };
    onChange({ ...data, categories: newCats });
  };

  const addCategory = () => {
    const newCats = [...categories, { name: "Category Name", items: [] }];
    onChange({ ...data, categories: newCats });
  };

  const removeCategory = (catIndex: number) => {
    const newCats = categories.filter((_: any, idx: number) => idx !== catIndex);
    onChange({ ...data, categories: newCats });
  };

  const addTechItem = (catIndex: number, techName: string) => {
    if (!techName.trim()) return;
    const currentItems = categories[catIndex].items || [];
    
    // Avoid duplicates
    if (currentItems.includes(techName.trim())) {
      setSearchTerm((prev) => ({ ...prev, [catIndex]: "" }));
      return;
    }

    const newCats = [...categories];
    newCats[catIndex] = {
      ...newCats[catIndex],
      items: [...currentItems, techName.trim()],
    };
    onChange({ ...data, categories: newCats });
    setSearchTerm((prev) => ({ ...prev, [catIndex]: "" }));
  };

  const removeTechItem = (catIndex: number, itemIndex: number) => {
    const currentItems = categories[catIndex].items || [];
    const newItems = currentItems.filter((_: any, idx: number) => idx !== itemIndex);

    const newCats = [...categories];
    newCats[catIndex] = {
      ...newCats[catIndex],
      items: newItems,
    };
    onChange({ ...data, categories: newCats });
  };

  return (
    <div className="space-y-6">
      {/* Visual styling switcher */}
      <div className="space-y-1.5 max-w-sm">
        <Label htmlFor="tech-style">Display Style</Label>
        <Select
          id="tech-style"
          value={displayStyle}
          onChange={(e) => updateStyle(e.target.value)}
          options={[
            { value: "badges", label: "Colorful Shields.io Badges" },
            { value: "grid", label: "Clean HTML Table Grid" },
            { value: "list", label: "Standard Bullet List" },
          ]}
        />
      </div>

      {/* Categories container */}
      <div className="space-y-6">
        {categories.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 italic text-center py-6 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No categories defined. Click &quot;Add Category Group&quot; to begin.
          </p>
        ) : (
          categories.map((cat: any, catIndex: number) => (
            <div
              key={catIndex}
              className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg space-y-4"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3">
                <div className="flex-1 space-y-1">
                  <Label className="text-[10px]">Category Group Name</Label>
                  <Input
                    value={cat.name || ""}
                    onChange={(e) => updateCategoryName(catIndex, e.target.value)}
                    placeholder="e.g. Frontend, Databases"
                    className="font-medium text-sm"
                  />
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-500 mt-5 hover:bg-red-50 dark:hover:bg-red-950/30"
                  onClick={() => removeCategory(catIndex)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {/* Technologies Tags List */}
              <div className="space-y-2">
                <Label className="text-[10px]">Active Technologies</Label>
                <div className="flex flex-wrap gap-1.5 p-2 min-h-[46px] border border-zinc-200 dark:border-zinc-800 rounded-md bg-zinc-50/30 dark:bg-zinc-950">
                  {(!cat.items || cat.items.length === 0) ? (
                    <span className="text-xs text-zinc-400 dark:text-zinc-500 italic p-1">No items added yet...</span>
                  ) : (
                    cat.items.map((tech: string, itemIdx: number) => (
                      <span
                        key={itemIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900 shadow-sm"
                      >
                        {tech}
                        <button
                          type="button"
                          onClick={() => removeTechItem(catIndex, itemIdx)}
                          className="hover:text-red-400 dark:hover:text-red-600 transition-colors focus:outline-none select-none cursor-pointer"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Add Custom Tech & Suggestions Grid */}
              <div className="space-y-3 pt-2">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type technology name (e.g. Next.js, Docker)..."
                    value={searchTerm[catIndex] || ""}
                    onChange={(e) => setSearchTerm((prev) => ({ ...prev, [catIndex]: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTechItem(catIndex, searchTerm[catIndex]);
                      }
                    }}
                  />
                  <Button
                    type="button"
                    onClick={() => addTechItem(catIndex, searchTerm[catIndex])}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>

                {/* Popular presets */}
                <div className="bg-zinc-50/50 dark:bg-zinc-900/30 p-2.5 rounded-md border border-zinc-100 dark:border-zinc-900 space-y-2">
                  <div className="text-[10px] font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider flex items-center gap-1 select-none">
                    <Sparkles className="h-3 w-3" /> Popular suggestions (Click to add)
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-[120px] overflow-y-auto pr-1">
                    {Object.entries(PRESET_SUGGESTIONS).map(([groupName, groupItems]) =>
                      groupItems
                        .filter((tech) => !(cat.items || []).includes(tech))
                        .map((tech) => (
                          <button
                            key={tech}
                            type="button"
                            onClick={() => addTechItem(catIndex, tech)}
                            className="px-2 py-0.5 rounded border border-zinc-200 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400 bg-white hover:bg-zinc-100 dark:bg-zinc-950 dark:hover:bg-zinc-800 transition-colors text-xs select-none cursor-pointer"
                          >
                            {tech}
                          </button>
                        ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={addCategory}
        className="w-full flex items-center justify-center gap-1.5"
      >
        <FolderPlus className="h-4 w-4" /> Add Category Group
      </Button>
    </div>
  );
};
