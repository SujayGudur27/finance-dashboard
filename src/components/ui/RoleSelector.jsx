import { Lock, Key } from 'lucide-react';
import useStore from '../../store/useStore';

export default function RoleSelector() {
  const { role, setRole } = useStore();

  const toggleRole = () => {
    setRole(role === 'viewer' ? 'admin' : 'viewer');
  };

  return (
    <button
      onClick={toggleRole}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-obsidian-700 hover:bg-obsidian-600 transition-colors"
    >
      {role === 'viewer' ? <Lock className="w-4 h-4" /> : <Key className="w-4 h-4" />}
      <span className="text-sm font-medium">{role === 'viewer' ? 'Viewer' : 'Admin'}</span>
    </button>
  );
}