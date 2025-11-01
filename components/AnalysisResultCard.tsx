import React from 'react';
import type { AnalysisResult } from '../types';
import { TagIcon, RipenessIcon, CheckCircleIcon, XCircleIcon, QuestionMarkCircleIcon, LeafIcon } from './icons';

const getStatusIcon = (status: 'Healthy' | 'Diseased' | 'Uncertain') => {
  switch (status) {
    case 'Healthy':
      return <CheckCircleIcon className="w-6 h-6 text-green-500" />;
    case 'Diseased':
      return <XCircleIcon className="w-6 h-6 text-red-500" />;
    case 'Uncertain':
      return <QuestionMarkCircleIcon className="w-6 h-6 text-yellow-500" />;
  }
};

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: string | React.ReactNode;}> = ({ icon, label, value }) => (
    <div className="flex items-center py-3">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500">{label}</p>
            {typeof value === 'string' ? (
                <p className="text-lg font-semibold text-gray-900">{value}</p>
            ) : (
                <div className="mt-1">{value}</div>
            )}
        </div>
    </div>
);

export const AnalysisResultCard: React.FC<{ result: AnalysisResult }> = ({ result }) => {
  const { variety, ripeness, isReadyToPick, disease } = result;

  return (
    <div className="bg-white rounded-lg animate-fade-in">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 border-b pb-2">Analysis Results</h2>
      <div className="space-y-2">
          <InfoRow 
            icon={<TagIcon className="w-5 h-5 text-gray-500" />}
            label="Variety"
            value={
                <span className="inline-block bg-red-100 text-red-800 text-base font-semibold px-3 py-1 rounded-full">
                    {variety}
                </span>
            }
          />
          <InfoRow 
            icon={<RipenessIcon className="w-5 h-5 text-gray-500" />}
            label="Ripeness"
            value={ripeness}
          />
          <InfoRow 
            icon={isReadyToPick ? <CheckCircleIcon className="w-5 h-5 text-green-600" /> : <XCircleIcon className="w-5 h-5 text-red-600" />}
            label="Ready to Pick?"
            value={isReadyToPick ? 'Yes' : 'No'}
          />

          <div className="pt-4 mt-4 border-t">
              <div className="flex items-center mb-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center mr-4">
                     <LeafIcon className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                      <p className="text-sm font-medium text-gray-500">Health Status</p>
                      <div className="flex items-center space-x-2">
                          {getStatusIcon(disease.status)}
                          <span className="text-lg font-semibold text-gray-900">{disease.status}</span>
                      </div>
                  </div>
              </div>
              <p className="text-gray-600 text-sm pl-12">{disease.details}</p>
          </div>
      </div>
    </div>
  );
};
