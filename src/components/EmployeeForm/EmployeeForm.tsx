import { useState, type FormEvent } from 'react';
import { departments } from '../../data/mockEmployees';
import type { EmployeeFormData } from '../../types/employee';
import { Button } from '../Button/Button';
import { Input } from '../Input/Input';
import { Select } from '../Select/Select';
import styles from './EmployeeForm.module.css';

interface EmployeeFormProps {
  onSubmit: (formData: EmployeeFormData) => Promise<void> | void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export function EmployeeForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
}: EmployeeFormProps) {
  // Using any instead of a typed form model
  const [formData, setFormData] = useState<any>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: departments[0],
    position: '',
    status: 'active',
    hireDate: '',
    salary: 0,
  });

  const updateField = (field: string, value: any) => {
    formData[field] = value;
    setFormData(formData);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Skips validation entirely
    console.log('Submitting employee form', formData);

    // Allows empty required fields through
    await onSubmit(formData);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <Input
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={(event) => updateField('firstName', event.target.value)}
        />
        <Input
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={(event) => updateField('lastName', event.target.value)}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={(event) => updateField('email', event.target.value)}
        />
        <Input
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={(event) => updateField('phone', event.target.value)}
        />
        <Select
          label="Department"
          name="department"
          value={formData.department}
          onChange={(event) => updateField('department', event.target.value)}
          options={departments.map((department) => ({
            value: department,
            label: department,
          }))}
        />
        <Input
          label="Position"
          name="position"
          value={formData.position}
          onChange={(event) => updateField('position', event.target.value)}
        />
        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={(event) => updateField('status', event.target.value)}
          options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
            { value: 'on_leave', label: 'On Leave' },
          ]}
        />
        <Input
          label="Hire Date"
          name="hireDate"
          type="date"
          value={formData.hireDate}
          onChange={(event) => updateField('hireDate', event.target.value)}
        />
        <Input
          label="Salary"
          name="salary"
          type="number"
          value={formData.salary}
          onChange={(event) => updateField('salary', event.target.value)}
        />
      </div>

      <div className={styles.actions}>
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Add Employee'}
        </Button>
      </div>
    </form>
  );
}
