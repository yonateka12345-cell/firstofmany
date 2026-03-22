'use client';

import { useState, useEffect } from 'react';
import { Plus, LayoutGrid, List, Filter, Clock, CheckCircle2, Circle, PlayCircle, Search, X } from 'lucide-react';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';
import CategoryManager from '@/components/CategoryManager';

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

interface Category {
  _id: string;
  name: string;
  color: string;
}

type StatusFilter = 'all' | 'pending' | 'in-progress' | 'completed';
type PriorityFilter = 'all' | 'low' | 'medium' | 'high';

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchTasks();
    fetchCategories();
  }, [statusFilter, priorityFilter, categoryFilter]);

  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (priorityFilter !== 'all') params.set('priority', priorityFilter);
      if (categoryFilter !== 'all') params.set('category', categoryFilter);

      const res = await fetch(`/api/tasks?${params}`);
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      const data = await res.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const createTask = async (formData: any) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const newTask = await res.json();
      setTasks((prev) => [newTask, ...prev]);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      const updatedTask = await res.json();
      setTasks((prev) => prev.map((t) => (t._id === id ? updatedTask : t)));
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const addCategory = async (name: string, color: string) => {
    try {
      const res = await fetch('/api/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, color }),
      });
      const newCategory = await res.json();
      setCategories((prev) => [newCategory, ...prev]);
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  const deleteCategory = async (id: string) => {
    try {
      await fetch(`/api/categories/${id}`, { method: 'DELETE' });
      setCategories((prev) => prev.filter((c) => c._id !== id));
      if (categoryFilter === id) setCategoryFilter('all');
    } catch (error) {
      console.error('Failed to delete category:', error);
    }
  };

  const filteredTasks = tasks.filter((task) =>
    task.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const taskCounts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    'in-progress': tasks.filter((t) => t.status === 'in-progress').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 border-r border-border bg-surface flex-shrink-0 flex flex-col">
        <div className="p-5 border-b border-border">
          <h1 className="text-xl font-bold flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            TaskFlow
          </h1>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <CategoryManager categories={categories} onAdd={addCategory} onDelete={deleteCategory} />
        </div>
      </aside>

      <main className="flex-1 flex flex-col">
        <header className="p-5 border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-elevated border-0 rounded-xl text-sm focus:ring-2 focus:ring-primary/50"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2.5 rounded-xl border transition-colors ${
                showFilters ? 'border-primary bg-primary/10 text-primary' : 'border-border text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>

            <button
              onClick={() => { setEditingTask(undefined); setIsFormOpen(true); }}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary hover:bg-primary-hover rounded-xl font-medium transition-colors"
            >
              <Plus className="w-5 h-5" />
              New Task
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 flex items-center gap-4 animate-fade-in">
              <div className="flex items-center gap-1 p-1 bg-elevated rounded-lg">
                {(['all', 'pending', 'in-progress', 'completed'] as StatusFilter[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      statusFilter === status ? 'bg-primary text-white' : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {status === 'all' ? 'All' : status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>

              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value as PriorityFilter)}
                className="px-3 py-2 bg-elevated border-0 rounded-lg text-sm"
              >
                <option value="all">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 bg-elevated border-0 rounded-lg text-sm"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
            </div>
          )}
        </header>

        <div className="flex-1 p-6 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-2xl bg-elevated flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8 text-zinc-600" />
              </div>
              <h3 className="text-lg font-medium text-zinc-400 mb-2">
                {searchQuery ? 'No tasks found' : 'No tasks yet'}
              </h3>
              <p className="text-sm text-zinc-500 mb-4">
                {searchQuery ? 'Try a different search term' : 'Create your first task to get started'}
              </p>
              {!searchQuery && (
                <button
                  onClick={() => { setEditingTask(undefined); setIsFormOpen(true); }}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover rounded-xl font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Create Task
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-3">
              {filteredTasks.map((task, index) => (
                <div key={task._id} style={{ animationDelay: `${index * 50}ms` }}>
                  <TaskCard
                    task={task}
                    onUpdate={updateTask}
                    onDelete={deleteTask}
                    onClick={() => { setEditingTask(task); setIsFormOpen(true); }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <TaskForm
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setEditingTask(undefined); }}
        onSubmit={editingTask?._id ? (data) => updateTask(editingTask._id, data) : createTask}
        categories={categories}
        initialData={editingTask}
      />
    </div>
  );
}
