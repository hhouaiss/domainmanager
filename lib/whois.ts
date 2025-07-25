import { WhoisData } from '@/types/domain';

export async function fetchWhoisData(domain: string): Promise<WhoisData> {
  try {
    const response = await fetch('/api/whois', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ domain }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch WHOIS data');
    }

    const whoisData = await response.json();
    return whoisData;
  } catch (error) {
    console.error('Error fetching WHOIS data:', error);
    throw new Error(`Failed to fetch WHOIS data for ${domain}: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}