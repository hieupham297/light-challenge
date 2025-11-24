import Head from 'next/head';
import { WorkflowForm } from '@/components/WorkflowForm';
import { WorkflowInfo } from '@/components/WorkflowInfo';

export default function Home() {
  return (
    <>
      <Head>
        <title>Invoice Approval Workflow</title>
        <meta name="description" content="Automated routing for invoice approvals" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="flex-grow flex flex-col">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-2xl font-bold">L</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Invoice Approval Workflow
                </h1>
                <p className="text-sm text-gray-500">
                  Automated routing for invoice approvals
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-grow bg-gray-50 py-8">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              <WorkflowInfo />
              <WorkflowForm />
            </div>
          </div>
        </main>

        <footer className="bg-white border-t border-gray-200 mt-auto">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>Invoice Approval System</span>
              <div className="flex gap-6">
                <a href="#" className="hover:text-gray-700 transition-colors">
                  Documentation
                </a>
                <a href="#" className="hover:text-gray-700 transition-colors">
                  Support
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}