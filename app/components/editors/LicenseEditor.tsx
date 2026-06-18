import * as React from "react";
import { Input, Textarea, Label, Select } from "../ui/Input";

interface LicenseEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

const LICENSE_BOILERPLATES: Record<string, string> = {
  MIT: `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`,
  "Apache 2.0": `Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.`,
  "GPL v3": `This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.`,
  BSD: `Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED.`,
  ISC: `Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARDARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS.`,
};

export const LicenseEditor: React.FC<LicenseEditorProps> = ({ data, onChange }) => {
  const contributingText = data.contributingText || "";
  const licenseType = data.licenseType || "None";
  const authorName = data.authorName || "";
  const licenseText = data.licenseText || "";

  const updateField = (key: string, value: any) => {
    onChange({ ...data, [key]: value });
  };

  const handleLicenseChange = (type: string) => {
    const defaultText = LICENSE_BOILERPLATES[type] || "";
    onChange({
      ...data,
      licenseType: type,
      licenseText: defaultText,
    });
  };

  return (
    <div className="space-y-4">
      {/* Contributing guidelines */}
      <div className="space-y-1.5">
        <Label htmlFor="contributing-text">Contributing Guidelines</Label>
        <Textarea
          id="contributing-text"
          value={contributingText}
          onChange={(e) => updateField("contributingText", e.target.value)}
          placeholder="e.g. Please open an issue first to discuss changes before sending a pull request..."
          rows={4}
        />
      </div>

      {/* License selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-zinc-100 dark:border-zinc-800">
        <div className="space-y-1.5">
          <Label htmlFor="license-select">License Type</Label>
          <Select
            id="license-select"
            value={licenseType}
            onChange={(e) => handleLicenseChange(e.target.value)}
            options={[
              { value: "None", label: "None / Proprietary" },
              { value: "MIT", label: "MIT License" },
              { value: "Apache 2.0", label: "Apache 2.0" },
              { value: "GPL v3", label: "GNU GPL v3" },
              { value: "BSD", label: "BSD 2-Clause" },
              { value: "ISC", label: "ISC License" },
            ]}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="license-author">Copyright Holder / Author Name</Label>
          <Input
            id="license-author"
            value={authorName}
            onChange={(e) => updateField("authorName", e.target.value)}
            placeholder="e.g. John Doe, My Company LLC"
            disabled={licenseType === "None"}
          />
        </div>
      </div>

      {/* License Contract text */}
      {licenseType !== "None" && (
        <div className="space-y-1.5 pt-2">
          <Label htmlFor="license-text">License Agreement Text</Label>
          <Textarea
            id="license-text"
            value={licenseText}
            onChange={(e) => updateField("licenseText", e.target.value)}
            placeholder="Detailed license text..."
            className="font-mono text-xs"
            rows={6}
          />
        </div>
      )}
    </div>
  );
};
