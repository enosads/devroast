"use client";

import { twMerge } from "tailwind-merge";

type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

const MIN_LINES = 16;

export function CodeEditor({ value, onChange, className }: CodeEditorProps) {
  const lineCount = Math.max(value.split("\n").length, MIN_LINES);
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <div
      className={twMerge(
        "flex flex-col bg-bg-input border border-border-primary overflow-hidden",
        className,
      )}
    >
      {/* Window header */}
      <div className="flex items-center h-10 px-4 gap-2 border-b border-border-primary shrink-0">
        <span className="size-3 rounded-full bg-red" />
        <span className="size-3 rounded-full bg-amber" />
        <span className="size-3 rounded-full bg-border-focus" />
      </div>

      {/* Editor body */}
      <div className="flex flex-1 min-h-[360px]">
        {/* Line numbers */}
        <div className="flex flex-col items-end gap-2 bg-bg-surface py-4 px-3 border-r border-border-primary select-none shrink-0 w-12">
          {lineNumbers.map((num) => (
            <span
              key={num}
              className="text-text-tertiary text-xs leading-[1.5] font-mono"
            >
              {num}
            </span>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="// paste your code here..."
          spellCheck={false}
          className="flex-1 bg-transparent text-text-primary text-xs leading-[1.5] font-mono p-4 resize-none outline-none placeholder:text-text-muted"
        />
      </div>
    </div>
  );
}
