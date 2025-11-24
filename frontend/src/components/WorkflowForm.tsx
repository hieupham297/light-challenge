import React from 'react';
import {
  CurrencyDollarIcon,
  UserGroupIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline';
import { Input } from './Input';
import { Select } from './Select';
import { Checkbox } from './Checkbox';
import { Button } from './Button';
import { Alert } from './Alert';
import { Card, CardHeader, CardContent, DetailRow } from './Card';
import { useWorkflowForm } from '@/hooks/useWorkflowForm';
import { DEPARTMENTS } from '@/types/workflow';
import { formatCurrency } from '@/utils/validation';

export const WorkflowForm: React.FC = () => {
  const {
    formData,
    submittedData,
    errors,
    result,
    error,
    loading,
    updateField,
    handleSubmit,
    reset,
    clearError,
  } = useWorkflowForm();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await handleSubmit();
  };

  return (
    <div className="space-y-6">
      <Card padding="lg">
        <CardHeader
          title="Invoice Approval Request"
          subtitle="Enter invoice details to route to the appropriate approver"
        />

        <form onSubmit={onSubmit} className="space-y-6">
          <Input
            label="Invoice Amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            value={formData.amount}
            onChange={(e) => updateField('amount', e.target.value)}
            error={errors.amount}
            helperText="Enter amount in USD"
            icon={<CurrencyDollarIcon className="h-5 w-5 text-gray-400" />}
            required
          />

          <Select
            label="Department"
            options={DEPARTMENTS}
            value={formData.department}
            onChange={(e) => updateField('department', e.target.value as any)}
            error={errors.department}
            helperText="Select department for this invoice"
            placeholder="Choose a department"
            required
          />

          <Checkbox
            label="Requires Manager Approval"
            description="Check if this invoice needs additional manager review"
            checked={formData.requiresManagerApproval}
            onChange={(e) =>
              updateField('requiresManagerApproval', e.target.checked)
            }
          />

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              fullWidth
            >
              {loading ? 'Processing...' : 'Execute Workflow'}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={reset}
              disabled={loading}
            >
              Reset
            </Button>
          </div>
        </form>
      </Card>

      {error && (
        <Alert
          variant="error"
          title="Workflow Execution Failed"
          message={error}
          onClose={clearError}
        />
      )}

      {result && submittedData && (
        <Card padding="lg" className="border-green-200 bg-green-50">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <div className="ml-4 flex-1">
              <h3 className="text-lg font-semibold text-green-900 mb-4">
                Approval Routed Successfully
              </h3>
              <CardContent>
                <DetailRow
                  label="Approver"
                  value={
                    <span className="font-semibold text-green-800">
                      {result.approver}
                    </span>
                  }
                  icon={<UserGroupIcon className="h-5 w-5 text-green-600" />}
                />
                <DetailRow
                  label="Notification Channel"
                  value={
                    <div className="flex items-center gap-2">
                      {result.notificationChannel === 'email' ? (
                        <EnvelopeIcon className="h-4 w-4 text-green-600" />
                      ) : (
                        <ChatBubbleLeftRightIcon className="h-4 w-4 text-green-600" />
                      )}
                      <span className="capitalize font-medium text-green-800">
                        {result.notificationChannel}
                      </span>
                    </div>
                  }
                />
                <DetailRow
                  label="Status"
                  value={
                    <span className="text-green-700">
                      {result.message}
                    </span>
                  }
                />
                <div className="mt-4 pt-4 border-t border-green-200">
                  <DetailRow
                    label="Invoice Details"
                    value={
                      <div className="space-y-1 text-green-700">
                        <div>
                          Amount: {formatCurrency(parseFloat(submittedData.amount))}
                        </div>
                        <div>
                          Department:{' '}
                          {DEPARTMENTS.find((d) => d.value === submittedData.department)
                            ?.label}
                        </div>
                        <div>
                          Manager Approval:{' '}
                          {submittedData.requiresManagerApproval ? 'Required' : 'Not Required'}
                        </div>
                      </div>
                    }
                  />
                </div>
              </CardContent>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};