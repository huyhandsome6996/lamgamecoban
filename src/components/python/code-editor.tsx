"use client";

import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import "prismjs/components/prism-python";
import "prismjs/themes/prism-tomorrow.css";
import { useMemo } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  minHeight?: number;
  readOnly?: boolean;
};

export default function CodeEditor({
  value,
  onChange,
  minHeight = 320,
  readOnly = false,
}: Props) {
  const highlight = useMemo(() => {
    return (code: string) => {
      try {
        return Prism.highlight(code, Prism.languages.python, "python");
      } catch {
        return code;
      }
    };
  }, []);

  return (
    <div
      className="rounded-lg overflow-hidden border border-zinc-700 bg-[#1e1e2e]"
      style={{ minHeight }}
    >
      <Editor
        value={value}
        onValueChange={onChange}
        highlight={highlight}
        padding={16}
        readOnly={readOnly}
        textareaClassName="code-editor-textarea"
        className="font-mono text-sm leading-relaxed min-h-full"
        style={{
          fontFamily:
            "'JetBrains Mono', 'Fira Code', 'Cascadia Code', Menlo, Monaco, Consolas, monospace",
          fontSize: 14,
          minHeight,
          color: "#f8f8f2",
        }}
      />
    </div>
  );
}
