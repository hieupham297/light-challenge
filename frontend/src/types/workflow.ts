import { WORKFLOW_CONFIG } from '@/config/workflowConfig';

export interface InvoiceApprovalRequest {
  amount: number;
  department: string;
  requiresManagerApproval: boolean;
}

export interface ApprovalResult {
  approver: string;
  notificationChannel: string;
  message: string;
}

export interface WorkflowFormData {
  amount: string;
  department: string;
  requiresManagerApproval: boolean;
}

export interface SelectOption {
  value: string;
  label: string;
}

export const DEPARTMENTS: SelectOption[] = WORKFLOW_CONFIG.departments;

export const INITIAL_FORM_DATA: WorkflowFormData = WORKFLOW_CONFIG.defaultValues;