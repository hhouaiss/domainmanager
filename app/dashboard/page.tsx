'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Domain } from '@/types/domain';
import { fetchWhoisData } from '@/lib/whois';
import DomainForm from '@/components/DomainForm';
import DomainCard from '@/components/DomainCard';
import { GlobeAltIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { doc, setDoc, collection, getDocs, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [domains, setDomains] = useState<Domain[]>([]);
  const [isAddingDomain, setIsAddingDomain] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadUserDomains = useCallback(async () => {
    if (!user) return;
    
    try {
      const domainsCollection = collection(db, 'users', user.uid, 'domains');
      const snapshot = await getDocs(domainsCollection);
      const loadedDomains = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Domain[];
      setDomains(loadedDomains);
    } catch (error) {
      console.error('Error loading domains:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }
    loadUserDomains();
  }, [user, router, loadUserDomains]);

  const saveDomainToFirestore = async (domain: Domain) => {
    if (!user) return;
    
    try {
      await setDoc(doc(db, 'users', user.uid, 'domains', domain.id), domain);
    } catch (error) {
      console.error('Error saving domain:', error);
    }
  };

  const deleteDomainFromFirestore = async (domainId: string) => {
    if (!user) return;
    
    try {
      await deleteDoc(doc(db, 'users', user.uid, 'domains', domainId));
    } catch (error) {
      console.error('Error deleting domain:', error);
    }
  };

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
      const updatedDomain = { 
        ...newDomain, 
        whoisData, 
        lastUpdated: new Date().toISOString(), 
        isLoading: false 
      };
      
      setDomains(prev => prev.map(d => 
        d.id === id ? updatedDomain : d
      ));
      
      await saveDomainToFirestore(updatedDomain);
    } catch (error) {
      console.error('Error fetching WHOIS data:', error);
      const updatedDomain = { ...newDomain, isLoading: false };
      setDomains(prev => prev.map(d => 
        d.id === id ? updatedDomain : d
      ));
      await saveDomainToFirestore(updatedDomain);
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
      const updatedDomain = { 
        ...domain, 
        whoisData, 
        lastUpdated: new Date().toISOString(), 
        isLoading: false 
      };
      
      setDomains(prev => prev.map(d => 
        d.id === domainId ? updatedDomain : d
      ));
      
      await saveDomainToFirestore(updatedDomain);
    } catch (error) {
      console.error('Error refreshing WHOIS data:', error);
      setDomains(prev => prev.map(d => 
        d.id === domainId 
          ? { ...d, isLoading: false }
          : d
      ));
    }
  };

  const deleteDomain = async (domainId: string) => {
    setDomains(prev => prev.filter(d => d.id !== domainId));
    await deleteDomainFromFirestore(domainId);
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your domains...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <GlobeAltIcon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <span className="text-lg sm:text-xl font-bold text-gray-900">Domain Manager</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <span className="hidden sm:inline text-gray-600">Welcome, {user?.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 text-gray-600 hover:text-gray-900"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Domain Dashboard</h1>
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