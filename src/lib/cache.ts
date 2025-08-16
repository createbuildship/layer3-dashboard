interface CacheItem<T> {
  data: T;
  timestamp: number;
  expiresAt: number;
}

class Cache {
  private cache = new Map<string, CacheItem<any>>();

  set<T>(key: string, data: T, ttlMinutes: number = 5): void {
    const now = Date.now();
    const expiresAt = now + (ttlMinutes * 60 * 1000);
    
    this.cache.set(key, {
      data,
      timestamp: now,
      expiresAt
    });
    
    console.log(`💾 Cached data for key: ${key}, expires in ${ttlMinutes} minutes`);
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    
    if (!item) {
      console.log(`❌ Cache miss for key: ${key}`);
      return null;
    }
    
    if (Date.now() > item.expiresAt) {
      console.log(`⏰ Cache expired for key: ${key}`);
      this.cache.delete(key);
      return null;
    }
    
    const ageMinutes = Math.round((Date.now() - item.timestamp) / (60 * 1000));
    console.log(`✅ Cache hit for key: ${key}, data is ${ageMinutes} minutes old`);
    return item.data;
  }

  delete(key: string): void {
    this.cache.delete(key);
    console.log(`🗑️ Deleted cache for key: ${key}`);
  }

  clear(): void {
    this.cache.clear();
    console.log(`🧹 Cleared all cache`);
  }

  getStatus(key: string): { exists: boolean; age: number; ageSeconds: number; expiresIn: number } | null {
    const item = this.cache.get(key);
    
    if (!item) {
      return null;
    }
    
    const now = Date.now();
    const age = Math.round((now - item.timestamp) / (60 * 1000));
    const ageSeconds = Math.round((now - item.timestamp) / 1000);
    const expiresIn = Math.round((item.expiresAt - now) / (60 * 1000));
    
    return {
      exists: true,
      age,
      ageSeconds,
      expiresIn
    };
  }
}

// Export singleton instance
export const cache = new Cache();

// Cache keys
export const CACHE_KEYS = {
  BALANCES: (address: string) => `balances:${address.toLowerCase()}`,
  TRANSACTION_COUNTS: (address: string) => `txcounts:${address.toLowerCase()}`,
  USER_DETAILS: (address: string) => `user:${address.toLowerCase()}`
};

// Cache TTLs (in minutes)
export const CACHE_TTL = {
  BALANCES: 5,        // 5 minutes
  TRANSACTION_COUNTS: 10,  // 10 minutes
  USER_DETAILS: 15    // 15 minutes
};
