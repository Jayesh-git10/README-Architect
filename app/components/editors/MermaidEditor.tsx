import * as React from "react";
import { Info, HelpCircle } from "lucide-react";
import { Textarea, Label } from "../ui/Input";
import { Button } from "../ui/Button";

interface MermaidEditorProps {
  data: any;
  onChange: (newData: any) => void;
}

const MERMAID_TEMPLATES = {
  flowchart: {
    name: "System Flowchart (graph TD)",
    syntax: `graph TD
    Client([Browser Client]) -->|1. Request API| API[Next.js App Router]
    API -->|2. Query Data| DB[(PostgreSQL Database)]
    DB -->|3. Return Records| API
    API -->|4. Send JSON response| Client`,
  },
  sequence: {
    name: "API Request Sequence (sequenceDiagram)",
    syntax: `sequenceDiagram
    actor User as Web Browser
    participant App as Next.js Server
    participant Auth as NextAuth.js
    participant DB as Postgres DB

    User->>App: GET /dashboard
    App->>Auth: Validate Session Cookie
    Auth-->>App: Session Valid (User Profile)
    App->>DB: Query User Statistics
    DB-->>App: Return Stats Rows
    App-->>User: Render HTML with Stats`,
  },
  state: {
    name: "Build Pipeline State (stateDiagram-v2)",
    syntax: `stateDiagram-v2
    [*] --> Pending
    Pending --> Running : Trigger webhook
    Running --> Success : Tests & Build Pass
    Running --> Failure : Syntax error / Fail tests
    Failure --> Pending : Commit fix
    Success --> Deploying : Run deployment tasks
    Deploying --> [*] : Live on Production`,
  },
};

export const MermaidEditor: React.FC<MermaidEditorProps> = ({ data, onChange }) => {
  const syntax = data.syntax || "";

  const updateSyntax = (val: string) => {
    onChange({ ...data, syntax: val });
  };

  const loadTemplate = (type: "flowchart" | "sequence" | "state") => {
    const template = MERMAID_TEMPLATES[type];
    if (template) {
      onChange({ ...data, chartType: type, syntax: template.syntax });
    }
  };

  return (
    <div className="space-y-4">
      {/* Templates select toolbar */}
      <div className="space-y-2">
        <Label>Diagram Blueprint Templates</Label>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => loadTemplate("flowchart")}
          >
            📊 Flowchart
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => loadTemplate("sequence")}
          >
            🔄 Sequence Diagram
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => loadTemplate("state")}
          >
            📈 State Diagram
          </Button>
        </div>
      </div>

      {/* Editor Syntax */}
      <div className="space-y-1.5">
        <Label htmlFor="mermaid-syntax">Mermaid Chart Code Syntax</Label>
        <Textarea
          id="mermaid-syntax"
          value={syntax}
          onChange={(e) => updateSyntax(e.target.value)}
          placeholder="graph TD&#10;    A-->B"
          className="font-mono text-xs leading-relaxed"
          rows={10}
        />
      </div>

      {/* Advice banner */}
      <div className="flex gap-2.5 p-3 rounded-lg border border-blue-200 bg-blue-50/50 dark:border-blue-900/40 dark:bg-blue-950/20 text-xs text-blue-800 dark:text-blue-300">
        <Info className="h-4 w-4 flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">GitHub Native Support</p>
          <p className="opacity-90 leading-normal">
            GitHub natively parses code blocks marked as <code className="px-1 py-0.5 rounded bg-blue-100 dark:bg-blue-900/60 font-mono text-[10px]">mermaid</code> and renders them as interactive vector diagrams directly in the README display view.
          </p>
        </div>
      </div>
    </div>
  );
};
