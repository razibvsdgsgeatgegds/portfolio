import React from 'react';
import { cn } from 'src/lib/utils';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="relative group">
        <textarea
          className={cn(
            "peer w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none transition-all duration-300 focus:bg-white/10 focus:border-indigo-500/50 placeholder:text-transparent min-h-[120px] resize-none",
            className
          )}
          placeholder={label}
          ref={ref}
          {...props}
        />
        <label className="absolute left-4 top-4 text-xs text-zinc-500 transition-all duration-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">
          {label}
        </label>
      </div>
    );
  }
);