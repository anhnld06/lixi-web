import { useState } from 'react';

const PLAYER_ID_KEY = 'lixi_player_id';
const COOKIE_NAME = 'lixi_pid';

/**
 * Generate a UUID v4
 */
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

/**
 * Get cookie value by name
 */
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

/**
 * Set cookie with 1 year expiry
 */
function setCookie(name, value) {
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
}

/**
 * Get or create a persistent player ID.
 * Uses both localStorage and cookie for anti-cheat redundancy.
 * If user clears localStorage, cookie still has the ID (and vice versa).
 */
function getOrCreatePlayerId() {
  // Try localStorage first
  const lsId = localStorage.getItem(PLAYER_ID_KEY);
  // Try cookie as fallback
  const cookieId = getCookie(COOKIE_NAME);

  if (lsId && cookieId) {
    // Both exist — prefer localStorage (could have been updated)
    // Sync cookie if different
    if (lsId !== cookieId) {
      setCookie(COOKIE_NAME, lsId);
    }
    return lsId;
  }

  if (lsId && !cookieId) {
    // localStorage has it, cookie was cleared — restore cookie
    setCookie(COOKIE_NAME, lsId);
    return lsId;
  }

  if (!lsId && cookieId) {
    // Cookie has it, localStorage was cleared — restore localStorage
    localStorage.setItem(PLAYER_ID_KEY, cookieId);
    return cookieId;
  }

  // Neither exists — create new
  const newId = generateUUID();
  localStorage.setItem(PLAYER_ID_KEY, newId);
  setCookie(COOKIE_NAME, newId);
  return newId;
}

/**
 * Hook that returns a stable player ID.
 * Persists across localStorage clears (via cookie) and cookie clears (via localStorage).
 */
export function usePlayerId() {
  const [playerId] = useState(() => getOrCreatePlayerId());
  return playerId;
}

