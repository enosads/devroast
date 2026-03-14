import type { BundledLanguage } from "shiki";
import { codeToHtml } from "shiki";
import { twMerge } from "tailwind-merge";

type CodeBlockProps = {
  code: string;
  language: BundledLanguage;
  filename?: string;
  className?: string;
};

export async function CodeBlock({
  code,
  language,
  filename,
  className,
}: CodeBlockProps) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: "vesper",
  });

  const lineCount = code.split("\n").length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1);

  return (
    <div
      className={twMerge(
        "flex flex-col border border-border-primary bg-bg-input overflow-hidden",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center h-10 px-4 gap-3 border-b border-border-primary">
        <span className="size-2.5 rounded-full bg-red" />
        <span className="size-2.5 rounded-full bg-amber" />
        <span className="size-2.5 rounded-full bg-border-focus" />
        <span className="flex-1" />
        {filename && (
          <span className="text-text-tertiary text-xs font-mono">
            {filename}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex">
        {/* Line numbers */}
        <div className="flex flex-col items-end gap-1.5 bg-bg-surface px-2.5 py-3 border-r border-border-primary select-none">
          {lineNumbers.map((num) => (
            <span
              key={num}
              className="text-text-tertiary text-[13px] font-mono leading-[1.5]"
            >
              {num}
            </span>
          ))}
        </div>

        <div
          className="flex-1 overflow-x-auto py-3 px-3 [&_pre]:!bg-transparent [&_pre]:!m-0 [&_pre]:!p-0 [&_code]:!text-[13px] [&_code]:!leading-[1.5] [&_code]:!font-mono"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki generates sanitized HTML for syntax highlighting
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
