'use client';

import { useState, useEffect } from 'react';
import { Domain } from '@/types/domain';
import { fetchWhoisData } from '@/lib/whois';
import { loadDomains, saveDomains } from '@/lib/storage';
import DomainForm from '@/components/DomainForm';
import DomainCard from '@/components/DomainCard';

export default function Home() {
  const [domains, setDomains] = useState<Domain[]>([]);
  const [isAddingDomain, setIsAddingDomain] = useState(false);

  useEffect(() => {
    const savedDomains = loadDomains();
    setDomains(savedDomains);
  }, []);

  useEffect(() => {
    saveDomains(domains);
  }, [domains]);

  const addDomain = async (domainName: string) => {
    const id = crypto.randomUUID();
    const newDomain: Domain = {
      id,
      name: domainName,
      isLoading: true,
    };

    setDomains(prev => [...prev, newDomain]);
    setIsAddingDomain(true);

    try {
      const whoisData = await fetchWhoisData(domainName);
      setDomains(prev => prev.map(d => 
        d.id === id 
          ? { ...d, whoisData, lastUpdated: new Date().toISOString(), isLoading: false }
          : d
      ));
    } catch (error) {
      console.error('Error fetching WHOIS data:', error);
      setDomains(prev => prev.map(d => 
        d.id === id 
          ? { ...d, isLoading: false }
          : d
      ));
    } finally {
      setIsAddingDomain(false);
    }
  };

  const refreshDomain = async (domainId: string) => {
    setDomains(prev => prev.map(d => 
      d.id === domainId 
        ? { ...d, isLoading: true }
        : d
    ));

    const domain = domains.find(d => d.id === domainId);
    if (!domain) return;

    try {
      const whoisData = await fetchWhoisData(domain.name);
      setDomains(prev => prev.map(d => 
        d.id === domainId 
          ? { ...d, whoisData, lastUpdated: new Date().toISOString(), isLoading: false }
          : d
      ));
    } catch (error) {
      console.error('Error refreshing WHOIS data:', error);
      setDomains(prev => prev.map(d => 
        d.id === domainId 
          ? { ...d, isLoading: false }
          : d
      ));
    }
  };

  const deleteDomain = (domainId: string) => {
    setDomains(prev => prev.filter(d => d.id !== domainId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Domain Manager</h1>
          <p className="text-gray-600">Track your domain registrations and expiration dates</p>
        </header>

        <DomainForm onAddDomain={addDomain} isLoading={isAddingDomain} />

        {domains.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No domains added yet</h3>
            <p className="text-gray-500 text-sm">Add your first domain above to start tracking WHOIS information</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {domains.map(domain => (
              <DomainCard
                key={domain.id}
                domain={domain}
                onRefresh={refreshDomain}
                onDelete={deleteDomain}
              />
            ))}
          </div>
        )}

        {domains.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              {domains.length} domain{domains.length !== 1 ? 's' : ''} tracked
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
