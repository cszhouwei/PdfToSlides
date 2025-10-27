// Storage interface for the PDF converter app
// Currently using in-memory storage is not needed for this stateless conversion tool

export interface IStorage {
  // Add storage methods here if needed
}

export class MemStorage implements IStorage {
  constructor() {
    // No persistent storage needed for PDF conversion
  }
}

export const storage = new MemStorage();
