import * as React from "react";
import { Input, Textarea, Label, Select } from "../ui/Input";

interface ProjectInfoEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

export const ProjectInfoEditor: React.FC<ProjectInfoEditorProps> = ({ data, onChange }) => {
  const updateField = (key: string, value: any) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5 col-span-2">
          <Label htmlFor="proj-title">Project Title</Label>
          <Input
            id="proj-title"
            value={data.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="e.g. My Amazing Project"
          />
        </div>

        <div className="space-y-1.5 col-span-2">
          <Label htmlFor="proj-desc">Project Subtitle / Short Description</Label>
          <Textarea
            id="proj-desc"
            value={data.subtitle || ""}
            onChange={(e) => updateField("subtitle", e.target.value)}
            placeholder="Provide a compelling description of what your project accomplishes."
            rows={3}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="proj-banner">Banner Image URL</Label>
          <Input
            id="proj-banner"
            value={data.bannerUrl || ""}
            onChange={(e) => updateField("bannerUrl", e.target.value)}
            placeholder="https://example.com/banner.png"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="proj-logo">Logo URL</Label>
          <Input
            id="proj-logo"
            value={data.logoUrl || ""}
            onChange={(e) => updateField("logoUrl", e.target.value)}
            placeholder="https://example.com/logo.png"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="proj-logo-align">Logo Alignment</Label>
          <Select
            id="proj-logo-align"
            value={data.logoAlign || "left"}
            onChange={(e) => updateField("logoAlign", e.target.value)}
            options={[
              { value: "left", label: "Left Aligned" },
              { value: "center", label: "Centered" },
              { value: "right", label: "Right Aligned" },
            ]}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="proj-logo-size">Logo Width (px)</Label>
          <Input
            id="proj-logo-size"
            type="number"
            value={data.logoSize || "100"}
            onChange={(e) => updateField("logoSize", e.target.value)}
            placeholder="100"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="proj-website">Website URL</Label>
          <Input
            id="proj-website"
            value={data.websiteUrl || ""}
            onChange={(e) => updateField("websiteUrl", e.target.value)}
            placeholder="https://myproject.com"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="proj-demo">Demo URL</Label>
          <Input
            id="proj-demo"
            value={data.demoUrl || ""}
            onChange={(e) => updateField("demoUrl", e.target.value)}
            placeholder="https://demo.myproject.com"
          />
        </div>
      </div>
    </div>
  );
};
