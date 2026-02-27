import React from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const statusConfig: Record<string, { label: string; classes: string }> = {
  active: { label: 'Active', classes: 'bg-green-100 text-green-700 border border-green-200' },
  completed: { label: 'Completed', classes: 'bg-blue-100 text-blue-700 border border-blue-200' },
  'on-hold': { label: 'On Hold', classes: 'bg-yellow-100 text-yellow-700 border border-yellow-200' },
  planning: { label: 'Planning', classes: 'bg-purple-100 text-purple-700 border border-purple-200' },
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const status = statusConfig[project.status] ?? {
    label: project.status,
    classes: 'bg-gray-100 text-gray-700 border border-gray-200',
  };

  return (
    <Link to={`/projects/${project.id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:border-indigo-300 cursor-pointer">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-semibold text-gray-900 truncate">{project.name}</h3>
            <p className="text-sm text-gray-500 mt-0.5">{project.client}</p>
          </div>
          <span className={`ml-3 text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap ${status.classes}`}>
            {status.label}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-500 mt-4">
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          {project.endDate && (
            <div className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>{new Date(project.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <div className="w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center">
              <span className="text-indigo-700 text-xs font-medium">
                {project.ownerName?.charAt(0).toUpperCase() ?? 'O'}
              </span>
            </div>
            <span>{project.ownerName}</span>
          </div>
          <div className="flex items-center gap-1 text-indigo-600">
            <span className="text-xs font-medium">View Board</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProjectCard;
