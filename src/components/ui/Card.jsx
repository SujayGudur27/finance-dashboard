import clsx from 'clsx';

const accentClasses = {
  gold: 'border-t-gold-400',
  emerald: 'border-t-emerald-500',
  rose: 'border-t-rose-500',
  none: ''
};

export default function Card({ title, icon: Icon, children, className, accent = 'none' }) {
  return (
    <div className={clsx('glass-card p-6', accentClasses[accent], className)}>
      {title && (
        <div className="flex items-center gap-2 mb-4">
          {Icon && <Icon className="w-5 h-5 text-slate-400" />}
          <h3 className="text-lg font-semibold text-slate-200">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
}