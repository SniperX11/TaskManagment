import React, { useState } from 'react';
import type { Task } from '../types';
import TaskCard from './TaskCard';
import { useUpdateTaskStatus } from '../hooks/useTasks';

interface KanbanBoardProps {
  tasks: Task[];
  projectId: string;
}

type StatusColumn = 'todo' | 'in-progress' | 'done';

const columns: { id: StatusColumn; label: string; headerColor: string; bgColor: string; countBg: string }[] = [
  { id: 'todo', label: 'Todo', headerColor: 'text-blue-700', bgColor: 'bg-blue-50', countBg: 'bg-blue-200 text-blue-800' },
  { id: 'in-progress', label: 'In Progress', headerColor: 'text-orange-700', bgColor: 'bg-orange-50', countBg: 'bg-orange-200 text-orange-800' },
  { id: 'done', label: 'Done', headerColor: 'text-green-700', bgColor: 'bg-green-50', countBg: 'bg-green-200 text-green-800' },
];

const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, projectId }) => {
  const [dragOverColumn, setDragOverColumn] = useState<StatusColumn | null>(null);
  const [draggingTaskId, setDraggingTaskId] = useState<string | null>(null);
  const updateStatus = useUpdateTaskStatus(projectId);

  const tasksByStatus = (status: StatusColumn) => tasks.filter((t) => t.status === status);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
    setDraggingTaskId(taskId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>, column: StatusColumn) => {
    e.preventDefault();
    setDragOverColumn(column);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, column: StatusColumn) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      updateStatus.mutate({ taskId, status: column });
    }
    setDragOverColumn(null);
    setDraggingTaskId(null);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDragEnd = () => {
    setDraggingTaskId(null);
    setDragOverColumn(null);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((column) => {
        const columnTasks = tasksByStatus(column.id);
        const isOver = dragOverColumn === column.id;

        return (
          <div
            key={column.id}
            className={`rounded-xl p-4 min-h-[400px] transition-all duration-200 ${column.bgColor} ${isOver ? 'ring-2 ring-indigo-400 ring-offset-1' : ''}`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDrop={(e) => handleDrop(e, column.id)}
            onDragLeave={handleDragLeave}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-semibold text-sm uppercase tracking-wide ${column.headerColor}`}>
                {column.label}
              </h3>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${column.countBg}`}>
                {columnTasks.length}
              </span>
            </div>

            <div className="space-y-3">
              {columnTasks.map((task) => (
                <div
                  key={task.id}
                  className={`transition-opacity duration-200 ${draggingTaskId === task.id ? 'opacity-40' : 'opacity-100'}`}
                >
                  <TaskCard
                    task={task}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onDragEnd={handleDragEnd}
                  />
                </div>
              ))}
              {columnTasks.length === 0 && (
                <div className={`border-2 border-dashed rounded-lg p-8 text-center ${isOver ? 'border-indigo-400 bg-indigo-50' : 'border-gray-300'}`}>
                  <p className="text-sm text-gray-400">
                    {isOver ? 'Drop here' : 'No tasks'}
                  </p>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
