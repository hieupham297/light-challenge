import React, { useState } from 'react';
import {
  InformationCircleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
} from '@heroicons/react/24/outline';
import { Card } from './Card';
import Image from 'next/image';

export const WorkflowInfo: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card padding="md" className="border-blue-200 bg-blue-50">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-3">
          <InformationCircleIcon className="h-6 w-6 text-blue-600 flex-shrink-0" />
          <div>
            <h3 className="text-base font-semibold text-blue-900">
              Workflow Logic
            </h3>
            <p className="text-sm text-blue-700 mt-0.5">
              {isExpanded ? 'Hide details' : 'View routing details'}
            </p>
          </div>
        </div>
        {isExpanded ? (
          <ChevronUpIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 text-blue-600 flex-shrink-0" />
        )}
      </button>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-blue-200 space-y-4">
          <div className="space-y-3 text-sm text-blue-900">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                1
              </div>
              <div>
                <p className="font-semibold mb-1">High Value ($10,000+)</p>
                <ul className="space-y-1 text-blue-800 ml-1">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>
                      Marketing: CMO via Email
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>
                      Other Departments: CFO via Slack
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <p className="font-semibold mb-1">
                  Medium Value ($5,000 - $10,000)
                </p>
                <ul className="space-y-1 text-blue-800 ml-1">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>
                      Manager Approval: Finance Manager via Email
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>
                      No Manager Approval: Finance Team via Slack
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                3
              </div>
              <div>
                <p className="font-semibold mb-1">Low Value (Under $5,000)</p>
                <ul className="space-y-1 text-blue-800 ml-1">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>
                      Finance Team via Slack
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-blue-200">
            <p className="text-xs font-semibold text-blue-900 mb-3">
              FLOWCHART
            </p>
            <div className="bg-white rounded-lg p-4 border border-blue-200 font-mono text-xs text-blue-900 overflow-x-auto">
              <Image
                src="flowchart.jpg"
                alt="Invoice Approval Workflow Diagram"
                width={800}
                height={600}
                className="w-full h-auto"
                priority
                unoptimized
              />
            </div>
          </div>

          <div className="pt-4 border-t border-blue-200">
            <p className="text-xs font-semibold text-blue-900 mb-3">
              EXAMPLES
            </p>
            <div className="space-y-2">
              <ExampleScenario
                amount="$15,000"
                department="Marketing"
                managerApproval={false}
                result="CMO via Email"
              />
              <ExampleScenario
                amount="$12,000"
                department="Engineering"
                managerApproval={false}
                result="CFO via Slack"
              />
              <ExampleScenario
                amount="$7,500"
                department="Sales"
                managerApproval={true}
                result="Finance Manager via Email"
              />
              <ExampleScenario
                amount="$6,000"
                department="Operations"
                managerApproval={false}
                result="Finance Team via Slack"
              />
              <ExampleScenario
                amount="$2,500"
                department="HR"
                managerApproval={false}
                result="Finance Team via Slack"
              />
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

interface ExampleScenarioProps {
  amount: string;
  department: string;
  managerApproval: boolean;
  result: string;
}

const ExampleScenario: React.FC<ExampleScenarioProps> = ({
  amount,
  department,
  managerApproval,
  result,
}) => {
  return (
    <div className="bg-white rounded-md p-3 text-xs border border-blue-200">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-4 flex-1">
          <span className="font-semibold text-blue-900 min-w-[60px]">
            {amount}
          </span>
          <span className="text-blue-700">{department}</span>
          <span
            className={`text-xs px-2 py-0.5 rounded ${
              managerApproval
                ? 'bg-purple-100 text-purple-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {managerApproval ? 'Manager Approval' : 'No Manager Approval'}
          </span>
        </div>
        <div className="text-right">
          <span className="text-blue-600">→</span>{' '}
          <span className="font-semibold text-blue-900">{result}</span>
        </div>
      </div>
    </div>
  );
};