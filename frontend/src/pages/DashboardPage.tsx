import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { useEmployeeSummary } from '../hooks/useEmployeeStatus';
import { useProjects } from '../hooks/useProjects';
import EmployeeStatusCard from '../components/EmployeeStatusCard';
import ProjectCard from '../components/ProjectCard';

const DashboardPage: React.FC = () => {
  const { user } = useAuthStore();

  if (user?.role === 'employee') {
    return <Navigate to="/my-tasks" replace />;
  }

  return <ManagerDashboard />;
};

const ManagerDashboard: React.FC = () => {
  const { data: summary, isLoading: summaryLoading, error: summaryError } = useEmployeeSummary();
  const { data: projects, isLoading: projectsLoading } = useProjects();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your team and projects</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Projects</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{projects?.length ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Team Members</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{summary?.employees.length ?? '—'}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Active Tasks</p>
          <p className="text-3xl font-bold text-orange-600 mt-1">
            {summary?.employees.reduce((sum, e) => sum + e.inProgressTasks, 0) ?? '—'}
          </p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Completed</p>
          <p className="text-3xl font-bold text-green-600 mt-1">
            {summary?.employees.reduce((sum, e) => sum + e.doneTasks, 0) ?? '—'}
          </p>
        </div>
      </div>

      {/* Projects */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Projects</h2>
        </div>
        {projectsLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <p className="text-gray-400">No projects found</p>
          </div>
        )}
      </section>

      {/* Team Status */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Team Status</h2>
        </div>
        {summaryLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-full" />
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-1" />
                    <div className="h-3 bg-gray-100 rounded w-1/2" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-14 bg-gray-100 rounded-lg" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : summaryError ? (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
            Failed to load team status
          </div>
        ) : summary && summary.employees.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {summary.employees.map((employee) => (
              <EmployeeStatusCard key={employee.employeeId} employee={employee} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <p className="text-gray-400">No team members found</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default DashboardPage;
