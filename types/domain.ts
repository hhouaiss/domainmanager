export interface Domain {
  id: string;
  name: string;
  whoisData?: WhoisData;
  lastUpdated?: string;
  isLoading?: boolean;
}

export interface WhoisData {
  registrar?: string;
  creationDate?: string;
  expirationDate?: string;
  status?: string[];
  nameServers?: string[];
}