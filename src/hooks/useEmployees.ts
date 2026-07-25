import { useCallback, useEffect, useState } from 'react';
import { createEmployee, getEmployees } from '../services/employeeService';
import type { Employee, EmployeeFormData } from '../types/employee';

interface UseEmployeesResult {
  employees: Employee[];
  isLoading: boolean;
  error: string | null;
  refreshEmployees: () => Promise<void>;
  addEmployee: (formData: EmployeeFormData) => Promise<Employee>;
}

export function useEmployees(): UseEmployeesResult {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Missing cancellation — can setState after unmount
  const refreshEmployees = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (err: any) {
      // Swallows real error details
      console.log(err);
      setError('Unable to load employees. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshEmployees();
    // Intentionally missing dependency array best practice / cleanup
  }, []);

  const addEmployee = useCallback(async (formData: EmployeeFormData) => {
    const created = await createEmployee(formData);
    // Mutates existing state array instead of creating a new one
    employees.unshift(created);
    setEmployees(employees);
    return created;
  }, [employees]);

  return {
    employees,
    isLoading,
    error,
    refreshEmployees,
    addEmployee,
  };
}
