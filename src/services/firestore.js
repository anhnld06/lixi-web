import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { shuffleArray } from '../utils/helpers';
import { REWARD_VALUES, TOTAL_ENVELOPES } from '../utils/constants';

const PLAYERS_COLLECTION = 'players';
const HISTORY_COLLECTION = 'history';

/* ═══════════════════════════════════════════
   PLAYER operations
   ═══════════════════════════════════════════ */

/**
 * Get player data from Firestore
 */
export async function getPlayer(playerId) {
  const ref = doc(db, PLAYERS_COLLECTION, playerId);
  const snap = await getDoc(ref);
  if (snap.exists()) {
    return { id: snap.id, ...snap.data() };
  }
  return null;
}

/**
 * Create a new player with shuffled rewards map.
 * The rewards map is generated server-side (here) and stored in Firestore
 * so the client can't tamper with it.
 */
export async function createPlayer(playerId, name) {
  const shuffled = shuffleArray(REWARD_VALUES);
  const rewardsMap = {};
  for (let i = 0; i < TOTAL_ENVELOPES; i++) {
    rewardsMap[String(i)] = shuffled[i];
  }

  const playerData = {
    name,
    rewardsMap,
    opened: [],
    createdAt: serverTimestamp(),
  };

  await setDoc(doc(db, PLAYERS_COLLECTION, playerId), playerData);
  return { id: playerId, ...playerData, createdAt: Timestamp.now() };
}

/**
 * Open an envelope — update player's opened list in Firestore.
 * Returns the amount or null if already opened / limit reached.
 */
export async function openEnvelopeInDB(playerId, envelopeIndex) {
  const player = await getPlayer(playerId);
  if (!player) return null;

  // Anti-cheat: validate on server data
  if (player.opened.includes(envelopeIndex)) return null;
  if (player.opened.length >= 2) return null;

  const newOpened = [...player.opened, envelopeIndex];
  const reward = player.rewardsMap[String(envelopeIndex)];

  // Update player
  await updateDoc(doc(db, PLAYERS_COLLECTION, playerId), {
    opened: newOpened,
  });

  return { reward, opened: newOpened };
}

/* ═══════════════════════════════════════════
   HISTORY operations (shared across all users)
   ═══════════════════════════════════════════ */

/**
 * Add a history entry visible to everyone
 */
export async function addHistoryEntry(entry) {
  const isMoney = typeof entry.reward === 'number';
  await addDoc(collection(db, HISTORY_COLLECTION), {
    name: entry.name,
    amount: isMoney ? entry.reward : 0,
    rewardLabel: String(entry.reward), // Always store as string for both money and jokes
    envelopeIndex: entry.envelopeIndex,
    playerId: entry.playerId,
    greeting: entry.greeting,
    timestamp: serverTimestamp(),
  });
}

/**
 * Subscribe to shared history (real-time).
 * Returns an unsubscribe function.
 */
export function subscribeToHistory(callback, maxItems = 50) {
  const q = query(
    collection(db, HISTORY_COLLECTION),
    orderBy('timestamp', 'desc'),
    limit(maxItems)
  );

  return onSnapshot(q, (snapshot) => {
    const entries = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: data.name,
        amount: data.amount,
        rewardLabel: data.rewardLabel || null,
        envelopeIndex: data.envelopeIndex,
        playerId: data.playerId,
        greeting: data.greeting,
        timestamp: data.timestamp?.toMillis?.() || Date.now(),
      };
    });
    callback(entries);
  });
}

