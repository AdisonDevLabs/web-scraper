// Mirroring the scraper_engine ENUM
export type ScraperEngine = 'STATIC' | 'DYNAMIC' | 'PROTECTED';

// Mirroring the job_status ENUM
export type JobStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';

export interface Target {
    id: string;
    name: string;
    baseUrl: string;
    engine: ScraperEngine;
    selectors: Record<string, string>; // e.g., { "price": ".amount" }
    frequencyMinutes: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface ExtractedData {
    id: number;
    targetId: string;
    sessionId: string;
    rawContent: any; // Using 'any' here as scraped data varies
    dataHash: string;
    scrapedAt: Date;
}