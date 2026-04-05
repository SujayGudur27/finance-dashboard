import { AlertCircle } from 'lucide-react';

export default function EmptyState({ message, icon: Icon = AlertCircle }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <Icon className="w-12 h-12 text-slate-500 mb-4" />
      <p className="text-slate-400">{message}</p>
    </div>
  );
}