
import React from 'react';
import SparkleIcon from './icons/SparkleIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-3">
        <SparkleIcon className="w-8 h-8 text-purple-400" />
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          AI Prompt Generator
        </h1>
      </div>
      <p className="mt-4 text-lg text-gray-400 max-w-xl mx-auto">
        Turn your simple ideas into powerful, professional AI prompts with a single click.
      </p>
    </header>
  );
};

export default Header;
