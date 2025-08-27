
import React, { useState, useEffect } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';

interface PromptOutputProps {
  promptText: string;
}

const PromptOutput: React.FC<PromptOutputProps> = ({ promptText }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => setIsCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setIsCopied(true);
  };

  return (
    <div className="relative bg-gray-900 p-4 rounded-lg border border-gray-700 animate-fade-in">
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-2 bg-gray-700 hover:bg-gray-600 rounded-md text-gray-300 transition-colors"
        aria-label="Copy to clipboard"
      >
        {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5" />}
      </button>
      <div className="pr-10">
        <h3 className="text-sm font-semibold text-gray-400 mb-2">Generated Prompt:</h3>
        <p className="text-gray-200 whitespace-pre-wrap font-mono text-sm leading-relaxed">
          {promptText}
        </p>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default PromptOutput;
