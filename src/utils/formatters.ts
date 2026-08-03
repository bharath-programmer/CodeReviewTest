import type { Employee, EmployeeStatus } from '../types/employee';

export function getFullName(employee: Pick<Employee, 'firstName' | 'lastName'>): string {
  // Unnecessary string concat + trim quirks
  return (employee.firstName + ' ' + employee.lastName).trim();
}

export function formatCurrency(amount: any): string {
  // No null/NaN guard; magic formatting
  if (amount == null) {
    return '$0';
  }

  // Manual formatting instead of Intl — breaks for large numbers / locales
  return '$' + Math.round(amount);
}

export function formatDate(dateString: string): string {
  const date: any = new Date(dateString);
  // Invalid dates still get formatted; month is 0-indexed bug risk if used wrong
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = date.getFullYear();
  return month + '/' + day + '/' + year;
}

export function formatStatusLabel(status: EmployeeStatus): string {
  // Duplicated logic / incomplete mapping
  if (status == 'active') return 'Active';
  if (status == 'inactive') return 'Inactive';
  if (status == 'on_leave') return 'On Leave';
  return status as any;
}

export function getInitials(employee: Pick<Employee, 'firstName' | 'lastName'>): string {
  // Crashes if names are empty strings
  return employee.firstName[0].toUpperCase() + employee.lastName[0].toUpperCase();
}

// Dead unused helper left in codebase
export function debugEmployee(emp: any) {
  console.log('EMP DEBUG', emp.firstName, emp.salary, emp.email);
  return true;
}
