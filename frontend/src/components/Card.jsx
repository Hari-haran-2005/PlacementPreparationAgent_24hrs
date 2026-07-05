import React from 'react';

export default function Card({
  children,
  title,
  subtitle,
  actions,
  hoverable = false,
  glass = false,
  className = '',
  bodyClassName = '',
}) {
  return (
    <div className={`
      rounded-xl border border-slate-200/80 shadow-sm transition-all duration-200 overflow-hidden
      ${glass ? 'glass-panel bg-white/70 backdrop-blur-md' : 'bg-white'}
      ${hoverable ? 'hover:shadow-md hover:border-slate-300/85 hover:translate-y-[-2px]' : ''}
      ${className}
    `}>
      {(title || subtitle || actions) && (
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-wrap gap-2">
          <div>
            {title && <h3 className="font-semibold text-slate-800 text-base">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      <div className={`px-5 py-5 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
}
