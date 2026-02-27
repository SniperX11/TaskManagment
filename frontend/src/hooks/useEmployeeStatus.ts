import { useQuery } from '@tanstack/react-query';
import { getEmployeeSummary, getEmployeeStatus, getMyTasks } from '../api/dashboard';

export const useEmployeeSummary = () => {
  return useQuery({
    queryKey: ['employeeSummary'],
    queryFn: getEmployeeSummary,
  });
};

export const useEmployeeStatus = (id: string) => {
  return useQuery({
    queryKey: ['employeeStatus', id],
    queryFn: () => getEmployeeStatus(id),
    enabled: !!id,
  });
};

export const useMyTasks = () => {
  return useQuery({
    queryKey: ['myTasks'],
    queryFn: getMyTasks,
  });
};
