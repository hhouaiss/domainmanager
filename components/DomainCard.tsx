'use client';

import { Domain } from '@/types/domain';
import { format } from 'date-fns';

interface DomainCardProps {
  domain: Domain;
  onRefresh: (domainId: string) => void;
  onDelete: (domainId: string) => void;
}

export default function DomainCard({ domain, onRefresh, onDelete }: DomainCardProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Unknown';
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const getDaysUntilExpiry = (expirationDate?: string) => {
    if (!expirationDate) return null;
    try {
      const expiry = new Date(expirationDate);
      const now = new Date();
      const diffTime = expiry.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    } catch {
      return null;
    }
  };

  const daysUntilExpiry = getDaysUntilExpiry(domain.whoisData?.expirationDate);
  const isExpiringSoon = daysUntilExpiry !== null && daysUntilExpiry < 30;
  const isExpired = daysUntilExpiry !== null && daysUntilExpiry < 0;

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 break-all">{domain.name}</h3>
        <div className="flex gap-1 ml-2">
          <button
            onClick={() => onRefresh(domain.id)}
            disabled={domain.isLoading}
            className="p-1 text-gray-500 hover:text-blue-600 transition-colors"
            title="Refresh WHOIS data"
          >
            <svg className={`w-4 h-4 ${domain.isLoading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(domain.id)}
            className="p-1 text-gray-500 hover:text-red-600 transition-colors"
            title="Delete domain"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {domain.isLoading ? (
        <div className="text-center py-4">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-sm text-gray-500 mt-2">Fetching WHOIS data...</p>
        </div>
      ) : domain.whoisData ? (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-700 sm:text-gray-600">Registrar:</span>
            <span className="font-medium text-gray-900">{domain.whoisData.registrar || 'Unknown'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700 sm:text-gray-600">Created:</span>
            <span className="font-medium text-gray-900">{formatDate(domain.whoisData.creationDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700 sm:text-gray-600">Expires:</span>
            <span className={`font-medium ${isExpired ? 'text-red-600' : isExpiringSoon ? 'text-yellow-600' : 'text-green-600'}`}>
              {formatDate(domain.whoisData.expirationDate)}
            </span>
          </div>
          {daysUntilExpiry !== null && (
            <div className="flex justify-between">
              <span className="text-gray-700 sm:text-gray-600">Days until expiry:</span>
              <span className={`font-medium ${isExpired ? 'text-red-600' : isExpiringSoon ? 'text-yellow-600' : 'text-green-600'}`}>
                {isExpired ? 'Expired' : `${daysUntilExpiry} days`}
              </span>
            </div>
          )}
          {domain.lastUpdated && (
            <div className="text-xs text-gray-400 pt-2 border-t">
              Last updated: {formatDate(domain.lastUpdated)}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-4">
          <p className="text-gray-500 text-sm">No WHOIS data available</p>
          <button
            onClick={() => onRefresh(domain.id)}
            className="mt-2 text-blue-600 hover:text-blue-800 text-sm underline"
          >
            Fetch WHOIS data
          </button>
        </div>
      )}
    </div>
  );
}