
export interface Paper {
  title: string;
  authors: string;
  conference: string;
  year: number;
  abstract: string;
  link: string;
}

export interface Page {
  id: number;
  tenantId: string;
  resourceType: 'API' | 'DB' | 'Worker' | 'Cache';
}

export interface Frame {
  id: number;
  page: Page | null;
  status: 'free' | 'occupied' | 'swapping-in' | 'swapping-out';
}

export interface PageTableEntry {
  pageId: number;
  frameId: number | null;
  present: boolean;
}
