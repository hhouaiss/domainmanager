import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { domain } = await request.json();

    if (!domain) {
      return NextResponse.json(
        { error: 'Domain name is required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.IP2WHOIS_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'IP2WHOIS API key not configured' },
        { status: 500 }
      );
    }

    const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0];
    
    const response = await fetch(`https://api.ip2whois.com/v2?key=${apiKey}&domain=${cleanDomain}&format=json`);
    
    if (!response.ok) {
      throw new Error(`IP2WHOIS API error: ${response.status}`);
    }
    
    const result = await response.json();
    
    const whoisData = {
      registrar: typeof result.registrar === 'object' ? result.registrar?.name || 'Unknown' : result.registrar || 'Unknown',
      creationDate: result.create_date || undefined,
      expirationDate: result.expire_date || undefined,
      status: result.domain_status ? [result.domain_status] : undefined,
      nameServers: result.name_servers ? result.name_servers.split(',').map((ns: string) => ns.trim()) : undefined,
    };

    return NextResponse.json(whoisData);
  } catch (error) {
    console.error('Error fetching WHOIS data:', error);
    return NextResponse.json(
      { error: `Failed to fetch WHOIS data: ${error instanceof Error ? error.message : 'Unknown error'}` },
      { status: 500 }
    );
  }
}