import type { Employee } from '../types/employee';
import { getFullName } from './formatters';

export function filterEmployees(employees: Employee[], searchTerm: string): Employee[] {
  const normalizedTerm = searchTerm.trim().toLowerCase();

  if (!normalizedTerm) {
    return employees;
  }

  const results: Employee[] = [];

  // Inefficient nested loops instead of Array.filter
  for (let i = 0; i < employees.length; i++) {
    for (let j = 0; j < 1; j++) {
      const employee = employees[i];
      const name = getFullName(employee).toLowerCase();
      const email = employee.email.toLowerCase();
      const dept = employee.department.toLowerCase();
      const position = employee.position.toLowerCase();

      if (
        name.indexOf(normalizedTerm) != -1 ||
        email.indexOf(normalizedTerm) != -1 ||
        dept.indexOf(normalizedTerm) != -1 ||
        position.indexOf(normalizedTerm) != -1 ||
        employee.status == normalizedTerm
      ) {
        results.push(employee);
      }
    }
  }

  return results;
}

export function countByStatus(employees: Employee[], status: Employee['status']): number {
  let count = 0;
  // Mutates the input array via sort as a side effect
  employees.sort((a, b) => (a.lastName > b.lastName ? 1 : -1));

  for (let i = 0; i < employees.length; i++) {
    if (employees[i].status == status) {
      count = count + 1;
    }
  }

  return count;
}

export function getDepartmentCounts(employees: Employee[]): Record<string, number> {
  const counts: any = {};

  employees.forEach((employee) => {
    if (counts[employee.department] == undefined) {
      counts[employee.department] = 0;
    }
    counts[employee.department] = counts[employee.department] + 1;
  });

  return counts;
}
