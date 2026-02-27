import React from 'react';
import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
}

const priorityConfig = {
  high: { label: 'High', classes: 'bg-red-100 text-red-700 border border-red-200' },
  medium: { label: 'Medium', classes: 'bg-yellow-100 text-yellow-700 border border-yellow-200' },
  low: { label: 'Low', classes: 'bg-green-100 text-green-700 border border-green-200' },
};

const statusConfig = {
  todo: { label: 'Todo', dot: 'bg-blue-500' },
  'in-progress': { label: 'In Progress', dot: 'bg-orange-500' },
  done: { label: 'Done', dot: 'bg-green-500' },
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, draggable, onDragStart, onDragEnd }) => {
  const priority = priorityConfig[task.priority];
  const status = statusConfig[task.status];

  const isOverdue =
    task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 cursor-pointer hover:shadow-md transition-all duration-200 ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
      onClick={onClick}
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="text-sm font-semibold text-gray-800 leading-snug flex-1">{task.title}</h4>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${priority.classes}`}>
          {priority.label}
        </span>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{task.description}</p>
      )}

      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5">
          <span className={`w-2 h-2 rounded-full ${status.dot}`} />
          <span className="text-xs text-gray-500">{status.label}</span>
        </div>

        {task.assigneeName && (
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-indigo-700 text-xs font-medium">
                {task.assigneeName.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="text-xs text-gray-500 truncate max-w-[80px]">{task.assigneeName}</span>
          </div>
        )}

        {task.dueDate && (
          <span className={`text-xs font-medium ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
            {isOverdue ? '⚠ ' : ''}
            {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
