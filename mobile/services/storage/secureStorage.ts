import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import type { UserProfile } from '@/types';

const PROFILE_KEY = 'shecanreach_user_profile_v1';
const PIN_HASH_KEY = 'shecanreach_pin_hash_v1';

const memoryFallback = new Map<string, string>();

async function isSecureStoreSupported(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  try {
    return await SecureStore.isAvailableAsync();
  } catch {
    return false;
  }
}

async function setSecureItem(key: string, value: string): Promise<void> {
  if (await isSecureStoreSupported()) {
    await SecureStore.setItemAsync(key, value);
    return;
  }
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    memoryFallback.set(key, value);
  }
}

async function getSecureItem(key: string): Promise<string | null> {
  if (await isSecureStoreSupported()) {
    return SecureStore.getItemAsync(key);
  }
  try {
    const val = await AsyncStorage.getItem(key);
    return val ?? memoryFallback.get(key) ?? null;
  } catch {
    return memoryFallback.get(key) ?? null;
  }
}

async function deleteSecureItem(key: string): Promise<void> {
  if (await isSecureStoreSupported()) {
    await SecureStore.deleteItemAsync(key);
    return;
  }
  try {
    await AsyncStorage.removeItem(key);
  } catch {
    // ignore in memory fallback
  }
  memoryFallback.delete(key);
}

/**
 * Deterministic salted hash for local 4-digit PIN comparison on-device.
 * Avoids storing raw PIN digits in plaintext.
 */
export function hashPin(pin: string, numericId: string): string {
  const input = `scr-pin:${numericId}:${pin}:eth`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${(h1 >>> 0).toString(16)}-${(h2 >>> 0).toString(16)}`;
}

export function generateAnonymousId(): { userId: string; numericId: string } {
  const num = Math.floor(1000 + Math.random() * 9000);
  const numericId = String(num);
  return {
    numericId,
    userId: `User #${numericId}`,
  };
}

export async function loadStoredProfile(): Promise<UserProfile | null> {
  const raw = await getSecureItem(PROFILE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

export async function createOrSaveProfile(profile: UserProfile): Promise<UserProfile> {
  await setSecureItem(PROFILE_KEY, JSON.stringify(profile));
  return profile;
}

export async function savePrivatePin(pin: string, profile: UserProfile): Promise<UserProfile> {
  const digest = hashPin(pin, profile.numericId);
  await setSecureItem(PIN_HASH_KEY, digest);
  const updated: UserProfile = {
    ...profile,
    hasPin: true,
    lastActiveAt: new Date().toISOString(),
  };
  await createOrSaveProfile(updated);
  return updated;
}

export async function removePrivatePin(profile: UserProfile): Promise<UserProfile> {
  await deleteSecureItem(PIN_HASH_KEY);
  const updated: UserProfile = {
    ...profile,
    hasPin: false,
    lastActiveAt: new Date().toISOString(),
  };
  await createOrSaveProfile(updated);
  return updated;
}

export async function verifyPrivatePin(pin: string, numericId: string): Promise<boolean> {
  const savedHash = await getSecureItem(PIN_HASH_KEY);
  if (!savedHash) return false;
  return savedHash === hashPin(pin, numericId);
}

export async function clearAllSecureCredentials(): Promise<void> {
  await deleteSecureItem(PROFILE_KEY);
  await deleteSecureItem(PIN_HASH_KEY);
}
