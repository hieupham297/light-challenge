import { useState, useCallback } from 'react';
import type {
  WorkflowFormData,
  InvoiceApprovalRequest,
  ApprovalResult,
} from '@/types/workflow';
import { validateWorkflowForm, type ValidationError } from '@/utils/validation';
import { executeWorkflow } from '@/services/workflowApi';
import { INITIAL_FORM_DATA } from '@/types/workflow';

interface UseWorkflowFormReturn {
  formData: WorkflowFormData;
  submittedData: WorkflowFormData | null;
  errors: Record<string, string>;
  result: ApprovalResult | null;
  error: string | null;
  loading: boolean;
  setFormData: (data: WorkflowFormData) => void;
  updateField: <K extends keyof WorkflowFormData>(
    field: K,
    value: WorkflowFormData[K]
  ) => void;
  handleSubmit: () => Promise<void>;
  reset: () => void;
  clearError: () => void;
}

export function useWorkflowForm(): UseWorkflowFormReturn {
  const [formData, setFormData] = useState<WorkflowFormData>(INITIAL_FORM_DATA);
  const [submittedData, setSubmittedData] = useState<WorkflowFormData | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<ApprovalResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const updateField = useCallback(
    <K extends keyof WorkflowFormData>(
      field: K,
      value: WorkflowFormData[K]
    ) => {
      setFormData((prev) => ({
        ...prev,
        [field]: value,
      }));
      if (errors[field]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    },
    [errors]
  );

  const handleSubmit = useCallback(async () => {
    setResult(null);
    setError(null);
    setErrors({});
    setSubmittedData(null);

    const validation = validateWorkflowForm(formData);
    if (!validation.isValid) {
      const errorMap: Record<string, string> = {};
      validation.errors.forEach((err: ValidationError) => {
        errorMap[err.field] = err.message;
      });
      setErrors(errorMap);
      return;
    }

    setLoading(true);
    try {
      const request: InvoiceApprovalRequest = {
        amount: parseFloat(formData.amount),
        department: formData.department as string,
        requiresManagerApproval: formData.requiresManagerApproval,
      };

      const approvalResult = await executeWorkflow(request);
      setResult(approvalResult);
      setSubmittedData({ ...formData });
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred');
      }
    } finally {
      setLoading(false);
    }
  }, [formData]);

  const reset = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setSubmittedData(null);
    setErrors({});
    setResult(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    formData,
    submittedData,
    errors,
    result,
    error,
    loading,
    setFormData,
    updateField,
    handleSubmit,
    reset,
    clearError,
  };
}