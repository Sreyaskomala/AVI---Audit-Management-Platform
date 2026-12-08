import React, { ReactNode } from 'react';
import { XIcon } from '../icons/XIcon';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  size?: 'md' | 'lg' | '2xl' | '4xl' | 'custom-xl';
}

const sizeClasses = {
  md: 'max-w-md',
  lg: 'max-w-lg',
  '2xl': 'max-w-2xl',
  '4xl': 'max-w-4xl',
  'custom-xl': 'max-w-6xl',
};

const Modal: React.FC<ModalProps> = ({ title, onClose, children, size = '2xl' }) => {
  return (
    <div
      className="fixed inset-0 bg-slate-900/50 dark:bg-black/75 backdrop-blur-sm z-40 flex justify-center items-start pt-8 pb-8 px-4 overflow-y-auto modal-wrapper"
      onClick={onClose}
    >
      <div
        className={`bg-white dark:bg-[#0B1E3D] border border-sky-100 dark:border-sky-400/20 text-slate-900 dark:text-white rounded-2xl shadow-2xl w-full ${sizeClasses[size]} my-auto flex flex-col print:!bg-white print:!text-black print:!border-none`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 sm:px-6 border-b border-sky-100 dark:border-sky-400/20 no-print">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="p-5 sm:p-6 overflow-y-auto max-h-[85vh] modal-content-area">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
