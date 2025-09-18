
export type HistoryEntry = {
  id: string;
  plant: string;
  disease: string;
  date: string;
  uri?: string;
  confidence?: number;
};

type Listener = () => void;

class HistoryStore {
  private entries: HistoryEntry[] = [];
  private listeners: Set<Listener> = new Set();

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private emit() {
    this.listeners.forEach(l => l());
  }

  getAll() {
    return this.entries;
  }

  add(entry: Omit<HistoryEntry, 'id' | 'date'> & { date?: string }) {
    const newEntry: HistoryEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      date: entry.date ?? new Date().toISOString(),
      plant: entry.plant,
      disease: entry.disease,
      uri: entry.uri,
      confidence: entry.confidence,
    };
    this.entries = [newEntry, ...this.entries].slice(0, 100);
    this.emit();
    return newEntry;
  }

  clear() {
    this.entries = [];
    this.emit();
  }
}

export const historyStore = new HistoryStore();


