export interface DepartmentOption {
  value: string;
  label: string;
}

export interface WorkflowFormConfig {
  departments: DepartmentOption[];
  amountValidation: {
    min: number;
    max: number;
    step: number;
  };
  defaultValues: {
    amount: string;
    department: string;
    requiresManagerApproval: boolean;
  };
}

export const WORKFLOW_CONFIG: WorkflowFormConfig = {
  departments: [
    { value: 'marketing', label: 'Marketing' },
    { value: 'engineering', label: 'Engineering' },
    { value: 'sales', label: 'Sales' },
    { value: 'operations', label: 'Operations' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
    { value: 'it', label: 'IT' },
    { value: 'legal', label: 'Legal' },
  ],
  amountValidation: {
    min: 0,
    max: 1000000,
    step: 0.01,
  },
  defaultValues: {
    amount: '',
    department: '',
    requiresManagerApproval: false,
  },
};

export const API_CONFIG = {
  baseUrl: '/api',
  endpoints: {
    executeWorkflow: '/workflow/execute',
  },
  timeout: 30000,
};