import * as React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input, Label, Select } from "../ui/Input";
import { Button } from "../ui/Button";

interface ApiTableEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

const HTTP_METHODS = [
  { value: "GET", label: "GET" },
  { value: "POST", label: "POST" },
  { value: "PUT", label: "PUT" },
  { value: "DELETE", label: "DELETE" },
  { value: "PATCH", label: "PATCH" },
];

export const ApiTableEditor: React.FC<ApiTableEditorProps> = ({ data, onChange }) => {
  const endpoints = data.endpoints || [];

  const updateEndpoint = (index: number, field: string, value: any) => {
    const newEndpoints = [...endpoints];
    newEndpoints[index] = { ...newEndpoints[index], [field]: value };
    onChange({ ...data, endpoints: newEndpoints });
  };

  const addEndpoint = () => {
    const newEp = { method: "GET", path: "/api/v1/resource", desc: "Short route description", request: "", response: "" };
    onChange({ ...data, endpoints: [...endpoints, newEp] });
  };

  const removeEndpoint = (index: number) => {
    const newEndpoints = endpoints.filter((_: any, idx: number) => idx !== index);
    onChange({ ...data, endpoints: newEndpoints });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {endpoints.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 italic text-center py-4 bg-zinc-50/50 dark:bg-zinc-900/30 rounded-lg border border-dashed border-zinc-200 dark:border-zinc-800">
            No endpoints defined. Click &quot;Add API Route&quot; to build your API reference table.
          </p>
        ) : (
          endpoints.map((ep: any, index: number) => (
            <div
              key={index}
              className="p-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg space-y-3 relative group"
            >
              <div className="absolute top-3 right-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                  onClick={() => removeEndpoint(index)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>

              {/* Path and Method */}
              <div className="grid grid-cols-1 md:grid-cols-[120px_1fr] gap-3 pt-6 md:pt-0">
                <div className="space-y-1">
                  <Label className="text-[10px]">Method</Label>
                  <Select
                    value={ep.method || "GET"}
                    onChange={(e) => updateEndpoint(index, "method", e.target.value)}
                    options={HTTP_METHODS}
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Endpoint Path</Label>
                  <Input
                    value={ep.path || ""}
                    onChange={(e) => updateEndpoint(index, "path", e.target.value)}
                    placeholder="e.g. /api/v1/users"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1">
                <Label className="text-[10px]">Description</Label>
                <Input
                  value={ep.desc || ""}
                  onChange={(e) => updateEndpoint(index, "desc", e.target.value)}
                  placeholder="e.g. Fetch details of all verified users."
                />
              </div>

              {/* Request and Response payload details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-[10px]">Request Body / Query Params (Optional)</Label>
                  <Input
                    value={ep.request || ""}
                    onChange={(e) => updateEndpoint(index, "request", e.target.value)}
                    placeholder="e.g. { role: 'admin' } or page=1"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-[10px]">Response Body / Code (Optional)</Label>
                  <Input
                    value={ep.response || ""}
                    onChange={(e) => updateEndpoint(index, "response", e.target.value)}
                    placeholder="e.g. 200 OK with User[]"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <Button type="button" onClick={addEndpoint} className="w-full flex items-center justify-center gap-1.5">
        <Plus className="h-4 w-4" /> Add API Route
      </Button>
    </div>
  );
};
