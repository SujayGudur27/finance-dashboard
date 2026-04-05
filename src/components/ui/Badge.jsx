import clsx from 'clsx';

export default function Badge({ type, category, size = 'default' }) {
  const isIncome = type === 'income';
  const baseClasses = clsx(
    'inline-flex items-center px-2 py-1 rounded-full text-xs font-medium',
    size === 'small' ? 'px-1.5 py-0.5 text-xs' : 'px-2 py-1 text-xs',
    isIncome ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
  );
  return (
    <span className={baseClasses}>
      {category}
    </span>
  );
}