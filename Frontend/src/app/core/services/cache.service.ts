import { Injectable } from '@angular/core';

export interface CacheItem<T = any> {
  data: T;
  timestamp: number;
  expiry: number;
}

@Injectable({
  providedIn: 'root'
})
export class CacheService {
  private cache = new Map<string, CacheItem>();
  private defaultTtl = 5 * 60 * 1000; // 5 minutes

  constructor() {
    console.log('💾 CacheService initialisé');
  }

  set<T>(key: string, data: T, ttl?: number): void {
    const expiry = ttl ?? this.defaultTtl;
    const timestamp = Date.now();
    
    console.log(`💾 Cache SET: ${key}`);
    console.log(`   TTL: ${expiry / 1000}s`);
    console.log(`   Taille approximative: ${JSON.stringify(data).length} bytes`);
    
    this.cache.set(key, {
      data,
      timestamp,
      expiry
    });
    
    console.log(`   ✅ Cache mis à jour. Taille totale: ${this.cache.size}`);
  }

  get<T>(key: string): T | null {
    const item = this.cache.get(key);
    if (!item) {
      console.log(`💾 Cache GET: ${key} -> ❌ Non trouvé`);
      return null;
    }

    const age = Date.now() - item.timestamp;
    const isExpired = age > item.expiry;
    
    console.log(`💾 Cache GET: ${key}`);
    console.log(`   Âge: ${Math.round(age / 1000)}s`);
    console.log(`   Expire dans: ${Math.round((item.expiry - age) / 1000)}s`);
    console.log(`   Expiré: ${isExpired}`);
    
    if (isExpired) {
      console.log(`   ⚠️ Cache expiré, suppression`);
      this.delete(key);
      return null;
    }

    console.log(`   ✅ Cache valide`);
    return item.data as T;
  }

  has(key: string): boolean {
    const item = this.cache.get(key);
    if (!item) {
      console.log(`💾 Cache HAS: ${key} -> false`);
      return false;
    }

    const isExpired = Date.now() - item.timestamp > item.expiry;
    if (isExpired) {
      console.log(`💾 Cache HAS: ${key} -> expiré, suppression`);
      this.delete(key);
      return false;
    }
    
    console.log(`💾 Cache HAS: ${key} -> true`);
    return true;
  }

  delete(key: string): void {
    console.log(`💾 Cache DELETE: ${key}`);
    this.cache.delete(key);
    console.log(`   ✅ Supprimé. Taille restante: ${this.cache.size}`);
  }

  clear(): void {
    const size = this.cache.size;
    console.log(`💾 Cache CLEAR - Suppression de ${size} élément(s)`);
    this.cache.clear();
    console.log(`   ✅ Cache vidé`);
  }

  clearByPrefix(prefix: string): void {
    const keysToDelete: string[] = [];
    this.cache.forEach((_, key) => {
      if (key.startsWith(prefix)) {
        keysToDelete.push(key);
      }
    });
    
    console.log(`💾 Cache CLEAR BY PREFIX: "${prefix}"`);
    console.log(`   ${keysToDelete.length} élément(s) à supprimer`);
    
    keysToDelete.forEach(key => this.cache.delete(key));
    
    console.log(`   ✅ Suppression terminée. Taille: ${this.cache.size}`);
  }

  clearExpired(): void {
    const keysToDelete: string[] = [];
    this.cache.forEach((item, key) => {
      if (Date.now() - item.timestamp > item.expiry) {
        keysToDelete.push(key);
      }
    });
    
    console.log(`💾 Cache CLEAR EXPIRED - ${keysToDelete.length} élément(s) expiré(s)`);
    
    keysToDelete.forEach(key => this.cache.delete(key));
    
    console.log(`   ✅ Nettoyage terminé. Taille: ${this.cache.size}`);
  }

  getOrSet<T>(key: string, fetcher: () => Promise<T>, ttl?: number): Promise<T> {
    console.log(`💾 Cache GET OR SET: ${key}`);
    
    const cached = this.get<T>(key);
    if (cached !== null) {
      console.log(`   ✅ Retour du cache`);
      return Promise.resolve(cached);
    }

    console.log(`   ⏳ Cache manquant, appel du fetcher...`);
    return fetcher().then(data => {
      console.log(`   ✅ Données récupérées, mise en cache`);
      this.set(key, data, ttl);
      return data;
    });
  }

  size(): number {
    const size = this.cache.size;
    console.log(`💾 Cache SIZE: ${size}`);
    return size;
  }

  keys(): string[] {
    const keys = Array.from(this.cache.keys());
    console.log(`💾 Cache KEYS: ${keys.length} clé(s)`);
    if (keys.length > 0 && keys.length <= 10) {
      console.log(`   Clés: ${keys.join(', ')}`);
    }
    return keys;
  }

  getStats(): { size: number; keys: string[]; expiredCount: number } {
    let expiredCount = 0;
    this.cache.forEach((item) => {
      if (Date.now() - item.timestamp > item.expiry) {
        expiredCount++;
      }
    });
    
    const stats = {
      size: this.cache.size,
      keys: this.keys(),
      expiredCount
    };
    
    console.log(`💾 Cache STATS:`);
    console.log(`   Taille: ${stats.size}`);
    console.log(`   Expirés: ${stats.expiredCount}`);
    console.log(`   Valides: ${stats.size - stats.expiredCount}`);
    
    return stats;
  }
}