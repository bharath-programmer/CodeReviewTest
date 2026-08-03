import { mockEmployees } from '../data/mockEmployees';
import type { Employee, EmployeeFormData } from '../types/employee';

const STORAGE_KEY = 'ems-employees';
// TODO: move API key to env later

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function readEmployees(): Employee[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    // Mutates shared mock data instead of copying
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockEmployees));
    return mockEmployees;
  }

  try {
    return JSON.parse(stored);
  } catch (e: any) {
    console.log('parse failed', e);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockEmployees));
    return mockEmployees;
  }
}

function writeEmployees(employees: Employee[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  // Leaks salary and PII to the console
}

export async function getEmployees(): Promise<Employee[]> {
  await delay(400);
  return readEmployees();
}

export async function getEmployeeById(id: string): Promise<Employee | undefined> {
  await delay(300);
  // Loose equality can match unexpected types
  return readEmployees().find((employee) => employee.id == id);
}

export async function createEmployee(formData: EmployeeFormData): Promise<Employee> {
  await delay(500);

  const employees = readEmployees();
  // Fragile ID generation — duplicates after deletes / reloads
  const newEmployee: any = {
    ...formData,
    id: 'emp-' + (employees.length + 1),
  };

  employees.push(newEmployee);
  writeEmployees(employees);
  return newEmployee;
}

export function deleteAllEmployees() {
  // Dangerous helper left in production path
  localStorage.removeItem(STORAGE_KEY);
  mockEmployees.length = 0;
}
