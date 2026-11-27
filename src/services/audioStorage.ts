// IndexedDB-backed persistent audio storage + local file download helper
// Enables 100% offline playback of downloaded English audios and exporting MP3 files locally.

import { CHARACTER_VOICES, cleanEnglishForSpeech, CharacterVoiceProfile } from './sound';

const DB_NAME = 'english_dojo_audio_db';
const DB_VERSION = 2;
const STORE_NAME = 'audios';

export interface StoredAudioRecord {
  key: string; // `${voiceId}:${cleanText}`
  voiceId: string;
  text: string;
  mimeType: string;
  blob: Blob;
  sizeBytes: number;
  createdAt: number;
}

export interface DownloadProgress {
  completed: number;
  total: number;
  currentText: string;
  failed: number;
}

class AudioStorageService {
  private dbPromise: Promise<IDBDatabase> | null = null;

  private openDB(): Promise<IDBDatabase> {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      return Promise.reject(new Error('IndexedDB no está disponible en este entorno.'));
    }
    if (this.dbPromise) return this.dbPromise;

    this.dbPromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (db.objectStoreNames.contains(STORE_NAME)) {
          db.deleteObjectStore(STORE_NAME);
        }
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        store.createIndex('voiceId', 'voiceId', { unique: false });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('Error abriendo IndexedDB'));
    });

    return this.dbPromise;
  }

  public makeKey(voiceId: string, rawText: string): string {
    const clean = cleanEnglishForSpeech(rawText);
    return `${voiceId}:${clean}`;
  }

  public async getAudio(voiceId: string, rawText: string): Promise<StoredAudioRecord | null> {
    const clean = cleanEnglishForSpeech(rawText);
    if (!clean) return null;
    try {
      const db = await this.openDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(`${voiceId}:${clean}`);
        req.onsuccess = () => resolve((req.result as StoredAudioRecord) || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      return null;
    }
  }

  public async hasAudio(voiceId: string, rawText: string): Promise<boolean> {
    const record = await this.getAudio(voiceId, rawText);
    return Boolean(record);
  }

  public async saveAudio(
    voiceId: string,
    rawText: string,
    blob: Blob
  ): Promise<StoredAudioRecord | null> {
    const clean = cleanEnglishForSpeech(rawText);
    if (!clean || !blob || blob.size === 0) return null;
    try {
      const db = await this.openDB();
      const record: StoredAudioRecord = {
        key: `${voiceId}:${clean}`,
        voiceId,
        text: clean,
        mimeType: blob.type || 'audio/mpeg',
        blob,
        sizeBytes: blob.size,
        createdAt: Date.now(),
      };
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.put(record);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
      return record;
    } catch {
      return null;
    }
  }

  public async getStats(): Promise<{ count: number; totalBytes: number }> {
    try {
      const db = await this.openDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const items = (req.result as StoredAudioRecord[]) || [];
          const totalBytes = items.reduce((sum, item) => sum + (item.sizeBytes || 0), 0);
          resolve({ count: items.length, totalBytes });
        };
        req.onerror = () => resolve({ count: 0, totalBytes: 0 });
      });
    } catch {
      return { count: 0, totalBytes: 0 };
    }
  }

  public async clearAll(): Promise<void> {
    try {
      const db = await this.openDB();
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.clear();
        req.onsuccess = () => resolve();
        req.onerror = () => resolve();
      });
    } catch {
      // ignore
    }
  }

  /**
   * Fetches an English audio blob from Neural TTS or online dictionary TTS
   * and stores it persistently in IndexedDB.
   */
  public async fetchAndStoreAudio(
    rawText: string,
    voiceId: string = 'emily'
  ): Promise<StoredAudioRecord | null> {
    const clean = cleanEnglishForSpeech(rawText);
    if (!clean) return null;

    const existing = await this.getAudio(voiceId, clean);
    if (existing) return existing;

    const profile: CharacterVoiceProfile =
      CHARACTER_VOICES.find((v) => v.id === voiceId) || CHARACTER_VOICES[0];

    // 1. Try Neural TTS endpoint (returns base64 MP3)
    if (clean.length <= 240) {
      const isLocalDev =
        typeof window !== 'undefined' &&
        (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
      const endpoints = isLocalDev
        ? ['/api/tts', 'https://ottsy.weilbyte.dev/api/generation']
        : ['https://ottsy.weilbyte.dev/api/generation', '/api/tts'];

      for (const endpoint of endpoints) {
        try {
          const controller = new AbortController();
          const timeoutId = window.setTimeout(() => controller.abort(), 5000);
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              text: clean,
              voice: profile.neuralVoiceId,
            }),
            signal: controller.signal,
          });
          window.clearTimeout(timeoutId);

          if (res.ok) {
            const json = await res.json();
            if (json && json.success && json.data) {
              const binaryString = window.atob(json.data);
              const bytes = new Uint8Array(binaryString.length);
              for (let i = 0; i < binaryString.length; i++) {
                bytes[i] = binaryString.charCodeAt(i);
              }
              const blob = new Blob([bytes], { type: 'audio/mpeg' });
              const saved = await this.saveAudio(profile.id, clean, blob);
              if (saved) return saved;
            }
          }
        } catch {
          // Try next endpoint
        }
      }
    }

    // 2. Fallback to Youdao / Google TTS fetch
    const fallbackUrls = [
      `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(clean)}&le=eng&type=${profile.youdaoType}`,
      `https://translate.google.com/translate_tts?ie=UTF-8&tl=${profile.lang}&client=tw-ob&q=${encodeURIComponent(clean)}`,
    ];

    for (const url of fallbackUrls) {
      try {
        const controller = new AbortController();
        const timeoutId = window.setTimeout(() => controller.abort(), 5000);
        const res = await fetch(url, { signal: controller.signal });
        window.clearTimeout(timeoutId);
        if (res.ok) {
          const blob = await res.blob();
          if (blob && blob.size > 100) {
            const saved = await this.saveAudio(profile.id, clean, blob);
            if (saved) return saved;
          }
        }
      } catch {
        // CORS or network error; try next
      }
    }

    return null;
  }

  /**
   * Batch downloads a list of English texts into IndexedDB with progress reporting.
   */
  public async downloadBatch(
    texts: string[],
    voiceId: string,
    onProgress?: (progress: DownloadProgress) => void
  ): Promise<DownloadProgress> {
    const uniqueClean = Array.from(
      new Set(texts.map((t) => cleanEnglishForSpeech(t)).filter(Boolean))
    );

    const progress: DownloadProgress = {
      completed: 0,
      total: uniqueClean.length,
      currentText: '',
      failed: 0,
    };

    for (const text of uniqueClean) {
      progress.currentText = text;
      onProgress?.({ ...progress });

      const result = await this.fetchAndStoreAudio(text, voiceId);
      if (!result) {
        progress.failed += 1;
      }
      progress.completed += 1;
      onProgress?.({ ...progress });
    }

    return progress;
  }

  /**
   * Triggers a browser file download (.mp3) for a phrase so the user can save it locally.
   */
  public async downloadAudioFileToDevice(
    rawText: string,
    voiceId: string = 'emily',
    customFilename?: string
  ): Promise<boolean> {
    const clean = cleanEnglishForSpeech(rawText);
    if (!clean) return false;

    const record = await this.fetchAndStoreAudio(clean, voiceId);
    if (!record) return false;

    const safeSlug = (customFilename || clean.slice(0, 36))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const url = URL.createObjectURL(record.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeSlug || 'englishgo-audio'}-${voiceId}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    return true;
  }
}

export const audioStorage = new AudioStorageService();
