"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  CalendarDays,
  LayoutDashboard,
  Bell,
  FolderKanban,
  Settings,
  Search,
  MoreVertical,
  Clock,
  ChevronRight,
  Filter,
  Menu,
  X,
  Edit2,
  Check,
  Zap,
  Target,
  Trophy,
} from "lucide-react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [inputTask, setInputTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      try {
        setTasks(JSON.parse(storedTasks));
      } catch (e) {
        console.error("Failed to parse tasks", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!inputTask.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputTask,
      completed: false,
      priority: priority,
      createdAt: new Date().toISOString(),
    };

    setTasks([newTask, ...tasks]);
    setInputTask("");
    setPriority("Medium");
    setIsModalOpen(false);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditValue(task.text);
  };

  const saveEdit = () => {
    setTasks(
      tasks.map((task) =>
        task.id === editingId ? { ...task, text: editValue } : task
      )
    );
    setEditingId(null);
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  const sortedTasks = [...tasks]
    .filter((t) => t.text.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "priority") {
        const pMap = { High: 3, Medium: 2, Low: 1 };
        return pMap[b.priority] - pMap[a.priority];
      }
      if (sortBy === "status") {
        return Number(a.completed) - Number(b.completed);
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  const getPriorityColor = (p) => {
    switch (p) {
      case "High":
        return "text-rose-600 bg-rose-50";
      case "Medium":
        return "text-amber-600 bg-amber-50";
      case "Low":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-zinc-500 bg-zinc-50";
    }
  };

  return (
    <main className="min-h-screen bg-[#fafafa] text-zinc-900 font-sans selection:bg-amber-100 antialiased">
      <div className="flex h-screen overflow-hidden relative">
        {/* MOBILE SIDEBAR OVERLAY */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-zinc-950/20 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* SIDEBAR */}
        <aside
          className={`fixed inset-y-0 left-0 w-72 bg-white border-r border-zinc-200 flex flex-col z-50 transition-transform duration-500 lg:relative lg:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="p-8 h-full flex flex-col">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-amber-500 shadow-lg shadow-zinc-100 ring-2 ring-white">
                  <Zap size={20} fill="currentColor" />
                </div>
                <span className="text-xl font-bold tracking-tight">TaskFlow</span>
              </div>
              <button
                className="lg:hidden p-2 text-zinc-400 hover:bg-zinc-100 rounded-xl"
                onClick={() => setIsSidebarOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="space-y-1">
              <NavItem icon={<LayoutDashboard size={18} />} label="Dashboard" active />
              <NavItem icon={<Target size={18} />} label="Objectives" />
              <NavItem icon={<CalendarDays size={18} />} label="Timeline" />
              <NavItem icon={<Bell size={18} />} label="Updates" badge="5" />
              <NavItem icon={<Settings size={18} />} label="Configuration" />
            </nav>

            <div className="mt-12">
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-4 px-4">
                Projects
              </h3>
              <nav className="space-y-1">
                <WorkspaceItem color="bg-amber-500" label="Brand Identity" />
                <WorkspaceItem color="bg-orange-500" label="Launch Strategy" />
                <WorkspaceItem color="bg-rose-500" label="Internal Tools" />
              </nav>
            </div>

            <div className="mt-auto pt-8 border-t border-zinc-100">
              <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-zinc-100 overflow-hidden ring-2 ring-zinc-50 group-hover:ring-amber-200 transition-all">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=James&backgroundColor=ffb300"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate group-hover:text-amber-600 transition-colors">James Wilson</p>
                  <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-widest">Enterprise Plan</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          {/* TOP HEADER */}
          <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-zinc-100 px-6 lg:px-10 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4 flex-1 max-w-2xl">
              <button
                className="lg:hidden p-2.5 text-zinc-500 hover:bg-zinc-100 rounded-xl"
                onClick={() => setIsSidebarOpen(true)}
              >
                <Menu size={22} />
              </button>
              <div className="relative w-full group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-amber-500 transition-colors" size={18} />
                <input
                  type="text"
                  placeholder="Scan through your tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-zinc-50/50 border-2 border-transparent rounded-2xl py-2.5 pl-12 pr-4 text-sm font-medium focus:bg-white focus:border-amber-500/10 focus:ring-4 focus:ring-amber-500/5 transition-all outline-none"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 ml-4">
              <div className="hidden md:flex items-center bg-zinc-100/50 rounded-xl p-1 gap-1 border border-zinc-200/50">
                <button
                  onClick={() => setSortBy("newest")}
                  className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${
                    sortBy === "newest" ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
                  }`}
                >
                  New
                </button>
                <button
                  onClick={() => setSortBy("priority")}
                  className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all ${
                    sortBy === "priority" ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500 hover:text-zinc-700"
                  }`}
                >
                  Level
                </button>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-zinc-900 hover:bg-amber-600 text-white px-5 py-2.5 rounded-2xl flex items-center gap-2 font-semibold text-sm transition-all shadow-md shadow-zinc-100 active:scale-95 whitespace-nowrap"
              >
                <Plus size={18} />
                <span className="hidden sm:inline">Add Task</span>
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto p-6 lg:p-12 bg-[#fafafa]">
            <div className="max-w-5xl mx-auto">
              <div className="mb-12">
                <span className="text-[10px] font-bold text-amber-600 uppercase tracking-[0.3em] mb-3 block">Productivity Console</span>
                <h1 className="text-3xl lg:text-4xl font-bold text-zinc-900 tracking-tight leading-tight">Welcome back, James</h1>
                <p className="text-zinc-500 mt-3 text-lg font-medium max-w-2xl">
                  You have <span className="text-zinc-900 font-bold underline decoration-amber-500 decoration-2 underline-offset-4">{tasks.length - completedCount}</span> tasks demanding attention today.
                </p>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
                <StatCard
                  label="Total Assets"
                  value={tasks.length}
                  icon={<FolderKanban size={20} />}
                  color="bg-zinc-900 text-white"
                  trend="+2.4%"
                />
                <StatCard
                  label="Finalized"
                  value={completedCount}
                  icon={<CheckCircle2 size={20} />}
                  color="bg-amber-500 text-white"
                  suffix={`/ ${tasks.length}`}
                />
                <StatCard
                  label="Efficiency"
                  value={tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0}
                  icon={<Trophy size={20} />}
                  color="bg-orange-500 text-white"
                  suffix="%"
                />
              </div>

              {/* TASK SECTION */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-6">
                  <div className="flex items-center gap-3">
                    <h2 className="text-xl font-bold tracking-tight text-zinc-900">Current Sprint</h2>
                    <span className="bg-zinc-100 text-zinc-500 text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {sortedTasks.length} Active
                    </span>
                  </div>
                  {completedCount > 0 && (
                    <button
                      onClick={clearCompleted}
                      className="text-[10px] font-bold uppercase tracking-widest text-rose-500 hover:text-rose-600 transition flex items-center gap-1.5"
                    >
                      <Trash2 size={14} />
                      Clear History
                    </button>
                  )}
                </div>

                {sortedTasks.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-24 bg-white border border-dashed border-zinc-200 rounded-[32px] shadow-sm">
                    <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mb-6">
                      <Zap className="text-zinc-200" size={32} />
                    </div>
                    <p className="text-zinc-400 font-semibold text-center">
                      The slate is clean. <br />
                      <span className="text-sm font-medium text-zinc-300 font-normal">Your next big move starts here.</span>
                    </p>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="mt-6 text-amber-600 font-bold uppercase tracking-widest text-[10px] hover:tracking-[0.2em] transition-all"
                    >
                      Initialize Workspace
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {sortedTasks.map((task) => (
                      <div
                        key={task.id}
                        className={`group bg-white border border-zinc-100 p-5 lg:p-6 rounded-[28px] flex items-center gap-6 hover:border-amber-500/20 hover:shadow-xl hover:shadow-zinc-200/40 transition-all duration-300 ${
                          task.completed ? "opacity-60 bg-zinc-50/30" : ""
                        }`}
                      >
                        <button
                          onClick={() => toggleTask(task.id)}
                          className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                            task.completed
                              ? "bg-amber-500 border-amber-500 text-white"
                              : "border-zinc-200 hover:border-amber-500 bg-white"
                          }`}
                        >
                          {task.completed && <Check size={16} strokeWidth={3} />}
                        </button>

                        <div className="flex-1 min-w-0">
                          {editingId === task.id ? (
                            <div className="flex items-center gap-3">
                              <input
                                autoFocus
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                                onBlur={saveEdit}
                                onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                                className="flex-1 bg-zinc-50 border border-amber-500/20 rounded-lg px-3 py-1.5 text-base font-semibold focus:bg-white outline-none"
                              />
                            </div>
                          ) : (
                            <p
                              className={`font-semibold text-zinc-900 truncate text-base lg:text-lg tracking-tight ${
                                task.completed ? "line-through text-zinc-300 font-normal" : ""
                              }`}
                            >
                              {task.text}
                            </p>
                          )}
                          <div className="flex items-center gap-3 mt-2">
                            <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-medium flex items-center gap-1.5">
                              <Clock size={12} className="text-zinc-200" />
                              {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 lg:pl-4 border-l border-zinc-50">
                          <button
                            onClick={() => startEditing(task)}
                            className="p-2.5 text-zinc-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                            title="Edit"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="p-2.5 text-zinc-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-zinc-950/30 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-10">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">Initialize Task</h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 text-zinc-400 hover:bg-zinc-100 rounded-xl transition-all"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-3 block">Definition</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="Enter objective..."
                    value={inputTask}
                    onChange={(e) => setInputTask(e.target.value)}
                    className="w-full bg-zinc-50 border border-transparent px-6 py-4 rounded-2xl outline-none focus:border-amber-500/20 focus:bg-white transition-all text-lg font-semibold"
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 block">Priority Rating</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["Low", "Medium", "High"].map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriority(p)}
                        className={`py-4 rounded-xl border-2 transition-all font-bold text-[10px] uppercase tracking-widest ${
                          priority === p
                            ? "border-amber-500 bg-amber-500 text-white shadow-lg shadow-amber-100"
                            : "border-zinc-50 hover:border-zinc-100 text-zinc-400 bg-zinc-50"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-4 rounded-2xl bg-zinc-50 hover:bg-zinc-100 text-zinc-500 font-bold text-[10px] uppercase tracking-widest transition-all"
                  >
                    Abort
                  </button>
                  <button
                    onClick={addTask}
                    disabled={!inputTask.trim()}
                    className="flex-1 px-6 py-4 rounded-2xl bg-zinc-900 hover:bg-amber-600 text-white font-bold text-[10px] uppercase tracking-widest transition-all disabled:opacity-30 shadow-lg shadow-zinc-100"
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function NavItem({ icon, label, active = false, badge }) {
  return (
    <button
      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group ${
        active ? "bg-zinc-900 text-white shadow-lg shadow-zinc-100" : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`${active ? "text-amber-500" : "text-zinc-300 group-hover:text-amber-500"} transition-colors`}>
          {icon}
        </div>
        <span className={`text-sm font-semibold tracking-tight`}>{label}</span>
      </div>
      {badge && (
        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${active ? "bg-amber-500 text-white" : "bg-zinc-100 text-zinc-500"}`}>
          {badge}
        </span>
      )}
    </button>
  );
}

function WorkspaceItem({ color, label }) {
  return (
    <button className="w-full flex items-center gap-3 px-4 py-2 text-zinc-500 hover:bg-zinc-50 rounded-xl transition-all group">
      <div className={`w-2.5 h-2.5 rounded-md ${color} group-hover:rotate-45 transition-transform shadow-sm`}></div>
      <span className="text-xs font-semibold group-hover:text-zinc-900 transition-colors">{label}</span>
      <ChevronRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0" />
    </button>
  );
}

function StatCard({ label, value, icon, color, suffix = "", trend }) {
  return (
    <div className={`p-8 rounded-[32px] border border-zinc-100 bg-white hover:border-amber-500/10 hover:shadow-2xl transition-all group relative overflow-hidden`}>
      <div className="flex items-center justify-between mb-6">
        <div className={`p-3 rounded-xl ${color} shadow-md transition-transform group-hover:scale-105 duration-300`}>
          {icon}
        </div>
        {trend && (
          <span className="text-[9px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md uppercase tracking-widest">
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-zinc-400 text-[9px] font-bold uppercase tracking-widest mb-1">{label}</p>
        <h3 className="text-4xl font-bold text-zinc-900 flex items-baseline gap-1.5">
          {value}
          <span className="text-zinc-200 text-xl font-semibold">{suffix}</span>
        </h3>
      </div>
      <div className="absolute -right-4 -bottom-4 opacity-[0.03] text-zinc-900 scale-125 group-hover:rotate-6 transition-transform duration-500">
        {icon}
      </div>
    </div>
  );
}