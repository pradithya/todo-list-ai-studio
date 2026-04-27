/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type FormEvent, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  ListTodo, 
  Calendar, 
  Star, 
  Archive, 
  LayoutGrid, 
  Search,
  CheckCircle
} from 'lucide-react';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('focus_flow_todos');
    if (saved) {
      try {
        setTodos(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse todos', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('focus_flow_todos', JSON.stringify(todos));
    }
  }, [todos, isLoaded]);

  const addTodo = (e?: FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: inputValue.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const completedCount = todos.filter(t => t.completed).length;
  const completionPercentage = todos.length > 0 ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <div className="flex h-screen bg-bg text-text-p font-sans selection:bg-accent/30 overflow-hidden">
      {/* Sidebar - Visible on large screens */}
      <aside className="hidden lg:flex w-64 bg-sidebar border-right border-border flex-col p-8 transition-all">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <CheckCircle className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">Taskflow</span>
        </div>

        <nav className="space-y-1">
          <NavItem icon={<ListTodo className="w-4 h-4" />} label="My Tasks" active />
          <NavItem icon={<Calendar className="w-4 h-4" />} label="Calendar" />
          <NavItem icon={<Star className="w-4 h-4" />} label="Important" />
          <NavItem icon={<Archive className="w-4 h-4" />} label="Archive" />
        </nav>

        <div className="mt-10 mb-2">
          <span className="text-[10px] font-bold tracking-widest text-text-s uppercase opacity-50 px-3">Projects</span>
        </div>
        <nav className="space-y-1">
          <NavItem icon={<LayoutGrid className="w-4 h-4" />} label="Design System" />
          <NavItem icon={<LayoutGrid className="w-4 h-4" />} label="Q4 Strategy" />
        </nav>

        <div className="mt-auto bg-surface border border-border p-5 rounded-2xl">
          <div className="text-2xl font-bold mb-1">{completionPercentage}%</div>
          <div className="text-[10px] text-text-s uppercase tracking-wider font-semibold">Daily Goal Reached</div>
          <div className="w-full bg-border h-1.5 rounded-full mt-3 overflow-hidden">
            <motion.div 
              className="bg-accent h-full"
              initial={{ width: 0 }}
              animate={{ width: `${completionPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 bg-bg relative overflow-y-auto">
        {/* Top Header */}
        <header className="h-20 px-10 flex items-center justify-between border-bottom border-border sticky top-0 bg-bg/80 backdrop-blur-md z-10">
          <div className="relative w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-s transition-colors group-focus-within:text-accent" />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              className="w-full bg-surface border border-border rounded-xl py-2.5 pl-11 pr-4 text-sm text-text-p outline-none focus:border-accent/50 transition-all placeholder:text-text-s/50"
            />
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-sm font-medium">{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
            </div>
            <div className="w-9 h-9 bg-surface border border-border rounded-full flex items-center justify-center text-accent text-xs font-bold">
              PA
            </div>
          </div>
        </header>

        <div className="max-w-3xl mx-auto w-full px-10 py-12">
          {/* List Title and Add Button */}
          <div className="flex items-center justify-between mb-10">
            <h1 className="text-3xl font-bold tracking-tight">Focus Mode</h1>
            <button 
              onClick={() => document.getElementById('main-todo-input')?.focus()}
              className="bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 shadow-lg shadow-accent/20 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>New Task</span>
            </button>
          </div>

          {/* Existing Persistence Logic used in styled Input */}
          <form onSubmit={addTodo} className="relative mb-12 group">
            <input
              id="main-todo-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="w-full bg-surface border border-border rounded-2xl px-6 py-5 pr-16 
                       text-xl transition-all duration-300 outline-none
                       focus:border-accent/40 focus:ring-4 focus:ring-accent/5
                       placeholder:text-text-s/30 shadow-sm"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3.5 
                       bg-accent text-white rounded-xl transition-all
                       hover:bg-accent/90 disabled:opacity-20 disabled:cursor-not-allowed
                       active:scale-95 shadow-md shadow-accent/10"
            >
              <Plus className="w-5 h-5" />
            </button>
          </form>

          {/* Task List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {todos.map((todo) => (
                <motion.div
                  key={todo.id}
                  layout
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
                  className="group flex items-center gap-5 bg-surface p-5 rounded-2xl border border-border 
                            transition-all duration-300 hover:border-accent/30 hover:shadow-xl hover:shadow-black/20"
                >
                  <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center
                              ${todo.completed 
                                ? 'bg-accent border-accent text-white shadow-inner shadow-black/20' 
                                : 'border-border text-transparent group-hover:border-accent/50'}`}
                  >
                    {todo.completed && <CheckCircle2 className="w-4 h-4 stroke-[3px]" />}
                  </button>

                  <span 
                    className={`flex-grow text-[1.05rem] font-medium transition-all duration-500 truncate
                              ${todo.completed ? 'text-text-s line-through decoration-text-s/50' : 'text-text-p'}`}
                  >
                    {todo.text}
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold px-2.5 py-1 bg-white/5 text-text-s rounded-md uppercase tracking-wider hidden sm:block">TASK</span>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="p-2 text-text-s opacity-0 group-hover:opacity-100 
                               hover:text-red-400 transition-all duration-200"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {todos.length === 0 && isLoaded && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-32 text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-surface border border-border mb-6 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                  <ListTodo className="w-10 h-10 text-text-s/20" />
                </div>
                <h3 className="text-xl font-bold text-text-p mb-2">No active tasks</h3>
                <p className="text-text-s text-sm">Organize your flow for a productive day.</p>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 py-2.5 px-3 rounded-xl cursor-pointer transition-all border border-transparent
                    ${active 
                      ? 'bg-accent-dim text-accent font-semibold' 
                      : 'text-text-s hover:text-text-p hover:bg-neutral-800/40'}`}>
      {icon}
      <span className="text-sm tracking-tight">{label}</span>
      {active && <motion.div layoutId="nav-active" className="ml-auto w-1.5 h-1.5 bg-accent rounded-full" />}
    </div>
  );
}

