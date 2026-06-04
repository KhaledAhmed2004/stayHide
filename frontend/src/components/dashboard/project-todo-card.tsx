"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Calendar, ListTodo, Layout, Code, Server, Globe } from "lucide-react";
import { ProjectTodo, ProjectTodoCategory } from "@/types";
import { cn } from "@/lib/utils";
import { ProjectTodoModal } from "./project-todo-modal";
import { ConfirmDialog } from "./confirm-dialog";

interface ProjectTodoCardProps {
  initialTodos: ProjectTodo[];
  projectId: string;
}

export function ProjectTodoCard({ initialTodos, projectId }: ProjectTodoCardProps) {
  const [todos, setTodos] = useState<ProjectTodo[]>(initialTodos);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<ProjectTodo | null>(null);
  const [todoToDelete, setTodoToDelete] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("all");

  const handleAddTodo = async (data: Partial<ProjectTodo>) => {
    if (editingTodo) {
      setTodos(todos.map(t => t.id === editingTodo.id ? { ...t, ...data } as ProjectTodo : t));
    } else {
      const todo: ProjectTodo = {
        id: Math.random().toString(36).substr(2, 9),
        title: data.title || "",
        category: data.category || "UI",
        completed: false,
        dueDate: data.dueDate || "Today",
      };
      setTodos([...todos, todo]);
    }
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteClick = (id: string) => {
    setTodoToDelete(id);
    setIsConfirmOpen(true);
  };

  const confirmDelete = async () => {
    if (todoToDelete) {
      setTodos(todos.filter(t => t.id !== todoToDelete));
      setTodoToDelete(null);
    }
  };

  const filteredTodos = activeTab === "all" 
    ? todos 
    : todos.filter(t => t.category.toLowerCase() === activeTab.toLowerCase());

  const categories: { label: string; value: string; icon: any }[] = [
    { label: "All", value: "all", icon: ListTodo },
    { label: "UI", value: "ui", icon: Layout },
    { label: "Frontend", value: "frontend", icon: Code },
    { label: "Backend", value: "backend", icon: Server },
    { label: "Deployment", value: "deployment", icon: Globe },
  ];

  return (
    <>
      <Card className="border-none shadow-sm bg-white overflow-hidden">
        <CardHeader className="border-b bg-slate-50/50 py-4 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">
            Project Specific Todos
          </CardTitle>
          <Button 
            size="sm" 
            onClick={() => {
              setEditingTodo(null);
              setIsModalOpen(true);
            }} 
            className="bg-blue-600 hover:bg-blue-700 h-8 px-3 gap-1.5 text-[11px] font-bold uppercase tracking-wider"
          >
            <Plus className="size-3.5" />
            Add Task
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <div className="px-4 pt-4 border-b bg-slate-50/20">
              <TabsList className="bg-slate-100/50 p-1 mb-4 h-9">
                {categories.map((cat) => (
                  <TabsTrigger 
                    key={cat.value} 
                    value={cat.value}
                    className="text-[10px] font-bold uppercase tracking-wider px-3 h-7 data-[state=active]:bg-white data-[state=active]:text-blue-600 data-[state=active]:shadow-sm transition-all"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            
            <div className="divide-y divide-slate-100 min-h-[200px] max-h-[400px] overflow-y-auto">
              {filteredTodos.length === 0 ? (
                <div className="p-12 text-center flex flex-col items-center gap-2">
                  <div className="size-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-300">
                    <ListTodo className="size-6" />
                  </div>
                  <p className="text-sm font-medium text-slate-400">No tasks in this category</p>
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="text-blue-600 text-xs font-bold uppercase tracking-wider"
                    onClick={() => {
                      setEditingTodo(null);
                      setIsModalOpen(true);
                    }}
                  >
                    Add one now
                  </Button>
                </div>
              ) : (
                filteredTodos.map((todo) => (
                  <div key={todo.id} className="group flex items-center justify-between p-4 hover:bg-slate-50/80 transition-colors">
                    <div className="flex items-center gap-4">
                      <Checkbox 
                        checked={todo.completed} 
                        onCheckedChange={() => toggleTodo(todo.id)}
                        className="size-5 border-slate-300 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
                      />
                      <div className="flex flex-col gap-1">
                        <span 
                          onClick={() => {
                            setEditingTodo(todo);
                            setIsModalOpen(true);
                          }}
                          className={cn(
                            "text-sm font-bold cursor-pointer transition-all",
                            todo.completed ? "text-slate-400 line-through" : "text-slate-800"
                          )}
                        >
                          {todo.title}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded border shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
                            todo.category === "UI" && "bg-pink-50 text-pink-600 border-pink-100",
                            todo.category === "Frontend" && "bg-blue-50 text-blue-600 border-blue-100",
                            todo.category === "Backend" && "bg-purple-50 text-purple-600 border-purple-100",
                            todo.category === "Deployment" && "bg-emerald-50 text-emerald-600 border-emerald-100",
                          )}>
                            {todo.category}
                          </span>
                          {todo.dueDate && (
                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                              <Calendar className="size-3" />
                              {todo.dueDate}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => handleDeleteClick(todo.id)}
                      className="size-8 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all rounded-full"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>
          </Tabs>
        </CardContent>
      </Card>

      <ProjectTodoModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        todo={editingTodo}
        onSubmit={handleAddTodo}
      />

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setTodoToDelete(null);
        }}
        onConfirm={confirmDelete}
        title="Delete Task?"
        description="Are you sure you want to delete this task? This action cannot be undone."
        variant="danger"
        confirmText="Delete Task"
      />
    </>
  );
}
