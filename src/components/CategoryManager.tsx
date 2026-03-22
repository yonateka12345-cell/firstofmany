'use client';

import { useState } from 'react';
import { Plus, Check, X } from 'lucide-react';

interface Category {
  _id: string;
  name: string;
  color: string;
}

interface CategoryManagerProps {
  categories: Category[];
  onAdd: (name: string, color: string) => void;
  onDelete: (id: string) => void;
}

const presetColors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e', '#06b6d4', '#f43f5e', '#64748b'];

export default function CategoryManager({ categories, onAdd, onDelete }: CategoryManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(presetColors[0]);

  const handleAdd = () => {
    if (!newName.trim()) return;
    onAdd(newName.trim(), newColor);
    setNewName('');
    setNewColor(presetColors[0]);
    setIsAdding(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Categories</span>
        <button
          onClick={() => setIsAdding(true)}
          className="p-1 rounded hover:bg-elevated text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {isAdding && (
        <div className="p-3 bg-elevated rounded-lg space-y-3 animate-fade-in">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Category name"
            className="w-full text-sm"
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          />
          <div className="flex flex-wrap gap-1.5">
            {presetColors.map((color) => (
              <button
                key={color}
                onClick={() => setNewColor(color)}
                className={`w-6 h-6 rounded-full transition-transform ${newColor === color ? 'scale-125 ring-2 ring-white/30' : ''}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} className="flex-1 p-1.5 rounded bg-primary text-white">
              <Check className="w-4 h-4 mx-auto" />
            </button>
            <button onClick={() => { setIsAdding(false); setNewName(''); }} className="flex-1 p-1.5 rounded bg-zinc-700 text-zinc-300">
              <X className="w-4 h-4 mx-auto" />
            </button>
          </div>
        </div>
      )}

      <div className="space-y-1">
        {categories.map((cat) => (
          <div key={cat._id} className="group flex items-center gap-2 p-2 rounded-lg hover:bg-elevated transition-colors">
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: cat.color }} />
            <span className="flex-1 text-sm text-zinc-300 truncate">{cat.name}</span>
            <button
              onClick={() => onDelete(cat._id)}
              className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition-all"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
