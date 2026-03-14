"use client";

import { useState } from "react";
import { CodeEditor } from "@/components/code-editor";
import { Button } from "@/components/ui/button";
import { Toggle } from "@/components/ui/toggle";

export function HomeEditor() {
  const [code, setCode] = useState("");

  const isEmpty = code.trim().length === 0;

  return (
    <>
      <CodeEditor
        value={code}
        onChange={setCode}
        className="w-full max-w-[780px]"
      />

      <div className="flex items-center justify-between w-full max-w-[780px]">
        <div className="flex items-center gap-4">
          <Toggle label="roast mode" defaultChecked />
          <span className="text-text-tertiary text-xs">
            {"// "}maximum sarcasm enabled
          </span>
        </div>

        <Button variant="primary" disabled={isEmpty}>
          $ roast_my_code
        </Button>
      </div>
    </>
  );
}
