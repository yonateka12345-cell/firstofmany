'use client';

import { Check, Trash2, Calendar, Flag } from 'lucide-react';
import { useState } from 'react';

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  category?: { _id: string; name: string; color: string };
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onClick: () => void;
}

const priorityColors = {
  low: 'bg-zinc-700 text-zinc-300',
  medium: 'bg-amber-500/20 text-amber-400',
  high: 'bg-red-500/20 text-red-400',
};

const statusColors = {
  pending: 'bg-zinc-800',
  'in-progress': 'bg-indigo-500/10 border border-indigo-500/30',
  completed: 'bg-zinc-800/50',
};

export default function TaskCard({ task, onUpdate, onDelete, onClick }: TaskCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const toggleComplete = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    onUpdate(task._id, { status: newStatus });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDeleting(true);
    setTimeout(() => onDelete(task._id), 150);
  };

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const taskDate = new Date(date);
    taskDate.setHours(0, 0, 0, 0);

    if (taskDate < today) return { text: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), className: 'text-red-400' };
    if (taskDate.getTime() === today.getTime()) return { text: 'Today', className: 'text-amber-400' };
    if (taskDate.getTime() === tomorrow.getTime()) return { text: 'Tomorrow', className: 'text-zinc-400' };
    return { text: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), className: 'text-zinc-500' };
  };

  const dueInfo = formatDate(task.dueDate);

  return (
    <div
      onClick={onClick}
      className={`group relative p-4 rounded-xl cursor-pointer transition-all duration-150 hover:shadow-lg hover:shadow-black/20 ${statusColors[task.status]} ${
        isDeleting ? 'opacity-0 scale-95' : 'animate-fade-in'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={toggleComplete}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150 flex-shrink-0 ${
            task.status === 'completed'
              ? 'bg-success border-success'
              : 'border-zinc-600 hover:border-primary'
          }`}
        >
          {task.status === 'completed' && (
            <Check className="w-3 h-3 text-black" strokeWidth={3} />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`font-medium text-sm leading-snug ${
              task.status === 'completed' ? 'line-through text-zinc-500' : 'text-zinc-100'
            }`}
          >
            {task.title}
          </h3>

          {task.description && task.status !== 'completed' && (
            <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{task.description}</p>
          )}

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
              <Flag className="w-3 h-3" />
              {task.priority}
            </span>

            {task.category && (
              <span
                className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium text-zinc-400"
                style={{ backgroundColor: `${task.category.color}20`, borderColor: task.category.color }}
              >
                {task.category.name}
              </span>
            )}

            {dueInfo && (
              <span className={`inline-flex items-center gap-1 text-xs ${dueInfo.className}`}>
                <Calendar className="w-3 h-3" />
                {dueInfo.text}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition-all duration-150"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
