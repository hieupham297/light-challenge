import { API_CONFIG } from '@/config/workflowConfig';
import type { InvoiceApprovalRequest, ApprovalResult } from '@/types/workflow';

class WorkflowApiService {
  private baseUrl: string;
  private timeout: number;

  constructor() {
    this.baseUrl = API_CONFIG.baseUrl;
    this.timeout = API_CONFIG.timeout;
  }

  async executeWorkflow(request: InvoiceApprovalRequest): Promise<ApprovalResult> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(
        `${this.baseUrl}${API_CONFIG.endpoints.executeWorkflow}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(request),
          signal: controller.signal,
        }
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `HTTP error! status: ${response.status}`
        );
      }

      const result: ApprovalResult = await response.json();
      return result;
    } catch (error) {
      clearTimeout(timeoutId);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new Error('Request timeout. Please try again.');
        }
        throw error;
      }
      
      throw new Error('An unexpected error occurred');
    }
  }
}

export const workflowApi = new WorkflowApiService();

export const executeWorkflow = (request: InvoiceApprovalRequest) => {
  return workflowApi.executeWorkflow(request);
};