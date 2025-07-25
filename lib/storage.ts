import { Domain } from '@/types/domain';

const STORAGE_KEY = 'domain-manager-domains';

export function loadDomains(): Domain[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading domains from storage:', error);
    return [];
  }
}

export function saveDomains(domains: Domain[]): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(domains));
  } catch (error) {
    console.error('Error saving domains to storage:', error);
  }
}