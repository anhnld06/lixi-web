/**
 * Fisher-Yates shuffle algorithm
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Check if a reward is money (number) or joke (string)
 */
export function isMoneyReward(reward) {
  return typeof reward === 'number';
}

/**
 * Format number to VND currency
 */
export function formatVND(amount) {
  if (typeof amount !== 'number') return '0đ';
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

/**
 * Format any reward (money or joke) for display
 */
export function formatReward(reward) {
  if (typeof reward === 'number') {
    return formatVND(reward);
  }
  return reward; // string joke reward
}

/**
 * Get a random item from an array
 */
export function getRandomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * Format timestamp to readable string
 */
export function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}
