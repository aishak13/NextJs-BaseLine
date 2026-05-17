import React from "react";

type Props = {
  code: string;
  language?: string;
};

export default function CodeBlock({ code, language = "typescript" }: Props) {
  return (
    <div className="relative">
      <div className="flex items-center justify-between bg-gray-800 text-gray-300 px-4 py-2 rounded-t-lg text-sm">
        <span className="flex items-center">
          <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
          <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
          <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
        </span>
        <span className="text-xs uppercase tracking-wide">{language}</span>
      </div>
      <pre className="bg-gray-900 text-gray-100 p-6 rounded-b-lg overflow-x-auto text-sm leading-relaxed">
        <code className="font-mono">{code}</code>
      </pre>
      <button 
        onClick={() => navigator.clipboard.writeText(code)}
        className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-gray-300 px-3 py-1 rounded text-xs transition-colors"
      >
        Copy
      </button>
    </div>
  );
}
