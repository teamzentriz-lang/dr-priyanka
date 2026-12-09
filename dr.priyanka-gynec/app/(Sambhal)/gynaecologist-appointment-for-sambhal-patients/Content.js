
"use client";

import { useState } from "react";
import { Copy } from "lucide-react";

export default function CopyMessageButton({ message }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Unable to copy message:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg bg-[#8F1738] px-5 py-3 font-semibold text-white transition hover:bg-[#74122E]"
    >
      <Copy className="h-4 w-4" />
      {copied ? "Copied!" : "Copy Message"}
    </button>
  );
}
