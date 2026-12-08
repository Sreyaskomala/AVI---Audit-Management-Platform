import React, { useState, useRef, useEffect } from 'react';
import { ChevronDownIcon } from '../icons/ChevronDownIcon';
import { XIcon } from '../icons/XIcon';

interface MultiSelectProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

const MultiSelect: React.FC<MultiSelectProps> = ({ label, options, selected, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const clearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange([]);
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full min-w-[200px] px-3.5 py-2 bg-white/90 dark:bg-[#0B1E3D]/90 border border-sky-200 dark:border-sky-400/25 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-sky-500/20 text-sm cursor-pointer"
      >
        <span className="text-slate-700 dark:text-slate-200 truncate mr-2 font-medium">
          {selected.length === 0 ? label : `${label}: ${selected.length} selected`}
        </span>
        <div className="flex items-center">
          {selected.length > 0 && (
            <div
              onClick={clearAll}
              className="mr-2 p-1 hover:bg-sky-100 dark:hover:bg-white/10 rounded-full cursor-pointer"
            >
              <XIcon className="h-3 w-3 text-slate-500 dark:text-slate-300" />
            </div>
          )}
          <ChevronDownIcon className="h-4 w-4 text-slate-400" />
        </div>
      </button>

      {isOpen && (
        <div className="absolute z-20 w-full mt-1.5 bg-white dark:bg-[#0B1E3D] border border-sky-100 dark:border-sky-400/25 rounded-xl shadow-xl max-h-60 overflow-y-auto p-1">
          {options.map((option) => (
            <div
              key={option}
              onClick={() => toggleOption(option)}
              className="flex items-center px-3 py-2 rounded-lg cursor-pointer hover:bg-sky-50 dark:hover:bg-sky-500/15 transition-colors"
            >
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => {}}
                className="h-4 w-4 text-sky-600 border-sky-300 rounded focus:ring-sky-500"
              />
              <span className="ml-2.5 text-sm text-slate-700 dark:text-slate-200">{option}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiSelect;
