import { useState, useCallback, useMemo, useEffect } from 'react';
import { usePlayerId } from './usePlayerId';
import { getRandomItem } from '../utils/helpers';
import { MAX_OPENS, GREETINGS } from '../utils/constants';
import {
  getPlayer,
  createPlayer,
  openEnvelopeInDB,
  addHistoryEntry,
  subscribeToHistory,
} from '../services/firestore';

export function useLixiGame() {
  const playerId = usePlayerId();

  const [username, setUsername] = useState('');
  const [rewardsMap, setRewardsMap] = useState(null);
  const [opened, setOpened] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [opening, setOpening] = useState(false);

  // On mount: check if player already exists in Firestore
  useEffect(() => {
    let cancelled = false;

    async function loadPlayer() {
      try {
        const player = await getPlayer(playerId);
        if (player && !cancelled) {
          setUsername(player.name);
          setRewardsMap(player.rewardsMap);
          setOpened(player.opened || []);
        }
      } catch (err) {
        console.error('Error loading player:', err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadPlayer();
    return () => { cancelled = true; };
  }, [playerId]);

  // Subscribe to shared history (real-time)
  useEffect(() => {
    const unsubscribe = subscribeToHistory((entries) => {
      setHistory(entries);
    }, 50);

    return () => unsubscribe();
  }, []);

  // Initialize game — create player in Firestore
  const initGame = useCallback(
    async (name) => {
      setLoading(true);
      try {
        const player = await createPlayer(playerId, name);
        setUsername(player.name);
        setRewardsMap(player.rewardsMap);
        setOpened([]);
      } catch (err) {
        console.error('Error creating player:', err);
      } finally {
        setLoading(false);
      }
    },
    [playerId]
  );

  // Open an envelope — validated by Firestore
  const openEnvelope = useCallback(
    async (index) => {
      if (opened.includes(index) || opened.length >= MAX_OPENS || !rewardsMap || opening) {
        return null;
      }

      setOpening(true);
      try {
        const result = await openEnvelopeInDB(playerId, index);
        if (!result) {
          setOpening(false);
          return null;
        }

        const greeting = getRandomItem(GREETINGS);

        // Update local state from Firestore response
        setOpened(result.opened);

        // Add to shared history (non-blocking — popup shows regardless)
        addHistoryEntry({
          name: username,
          reward: result.reward,
          envelopeIndex: index,
          playerId,
          greeting,
        }).catch((err) => console.error('History write error:', err));

        setOpening(false);
        return { reward: result.reward, greeting };
      } catch (err) {
        console.error('Error opening envelope:', err);
        setOpening(false);
        return null;
      }
    },
    [opened, rewardsMap, username, playerId, opening]
  );

  const canOpen = useMemo(() => opened.length < MAX_OPENS, [opened]);
  const opensLeft = useMemo(() => MAX_OPENS - opened.length, [opened]);

  // Total won by THIS player
  const totalWon = useMemo(
    () =>
      history
        .filter((e) => e.playerId === playerId)
        .reduce((sum, entry) => sum + entry.amount, 0),
    [history, playerId]
  );

  return {
    playerId,
    username,
    rewardsMap,
    opened,
    history,
    loading,
    opening,
    canOpen,
    opensLeft,
    totalWon,
    initGame,
    openEnvelope,
  };
}
