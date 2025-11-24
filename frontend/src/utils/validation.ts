import { WORKFLOW_CONFIG } from '@/config/workflowConfig';
import type { WorkflowFormData } from '@/types/workflow';

export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

const { amountValidation, departments } = WORKFLOW_CONFIG;

export function validateWorkflowForm(data: WorkflowFormData): ValidationResult {
  const errors: ValidationError[] = [];

  if (!data.amount || data.amount.trim() === '') {
    errors.push({
      field: 'amount',
      message: 'Amount is required',
    });
  } else {
    const amount = parseFloat(data.amount);
    if (isNaN(amount)) {
      errors.push({
        field: 'amount',
        message: 'Amount must be a valid number',
      });
    } else if (amount < amountValidation.min) {
      errors.push({
        field: 'amount',
        message: `Amount must be at least $${amountValidation.min}`,
      });
    } else if (amount > amountValidation.max) {
      errors.push({
        field: 'amount',
        message: `Amount must not exceed $${amountValidation.max.toLocaleString()}`,
      });
    }
  }

  if (!data.department || data.department.trim() === '') {
    errors.push({
      field: 'department',
      message: 'Department is required',
    });
  } else {
    const validDepartments = departments.map(d => d.value);
    if (!validDepartments.includes(data.department)) {
      errors.push({
        field: 'department',
        message: 'Invalid department selected',
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}