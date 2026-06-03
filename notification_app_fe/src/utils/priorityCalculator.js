import { NOTIFICATION_WEIGHTS, NOTIFICATION_TYPES } from '../constants/notificationTypes';

/**
 * Parses any incoming date representation into a unix timestamp (milliseconds).
 * 
 * @param {object} notification - Notification item
 * @returns {number} Unix timestamp in ms
 */
export function getNotificationTimestamp(notification) {
  const rawDate = notification.created_at || notification.timestamp || notification.date;
  if (!rawDate) return Date.now();
  const parsed = new Date(rawDate).getTime();
  return isNaN(parsed) ? Date.now() : parsed;
}

/**
 * Returns the weight of a notification type.
 * Case-insensitive lookup with fallback to Event weight (1).
 * 
 * @param {string} type - Notification type string
 * @returns {number} Priority weight
 */
export function getTypeWeight(type) {
  if (!type) return NOTIFICATION_WEIGHTS[NOTIFICATION_TYPES.EVENT];
  const normalizedType = type.trim().toLowerCase();
  return NOTIFICATION_WEIGHTS[normalizedType] || NOTIFICATION_WEIGHTS[NOTIFICATION_TYPES.EVENT];
}

/**
 * Calculates priority scores for a list of notifications,
 * normalizes their recency values, and attaches a `priorityScore` to each.
 * 
 * Score calculation:
 * priorityScore = (typeWeight * 1000) + recencyScore
 * 
 * Where recencyScore is normalized in the range [0, 999] across the current batch
 * to ensure that typeWeight remains the strict primary sort key.
 * 
 * @param {Array} notifications - List of raw notification objects
 * @returns {Array} List of notifications with priorityScore attached
 */
export function calculatePriorityScores(notifications) {
  if (!Array.isArray(notifications) || notifications.length === 0) {
    return [];
  }

  // 1. Gather timestamps
  const itemsWithTime = notifications.map(item => ({
    item,
    time: getNotificationTimestamp(item)
  }));

  const times = itemsWithTime.map(x => x.time);
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);
  const timeSpan = maxTime - minTime;

  // 2. Compute scores
  return itemsWithTime.map(({ item, time }) => {
    const weight = getTypeWeight(item.notification_type || item.type);
    
    // Normalize recency to [0, 999]
    let recencyScore = 999;
    if (timeSpan > 0) {
      recencyScore = ((time - minTime) / timeSpan) * 999;
    }

    const priorityScore = (weight * 1000) + recencyScore;

    return {
      ...item,
      priorityScore,
      parsedTimestamp: time // Attached for easier sorting
    };
  });
}

/**
 * Min-Heap implementation to extract the Top N notifications in O(M log N) time complexity.
 */
export class MinHeap {
  constructor(compareFn) {
    this.heap = [];
    this.compare = compareFn || ((a, b) => a - b);
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  push(val) {
    this.heap.push(val);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.size() === 0) return null;
    const top = this.heap[0];
    const bottom = this.heap.pop();
    if (this.size() > 0) {
      this.heap[0] = bottom;
      this._sinkDown(0);
    }
    return top;
  }

  _bubbleUp(idx) {
    while (idx > 0) {
      const parentIdx = Math.floor((idx - 1) / 2);
      if (this.compare(this.heap[idx], this.heap[parentIdx]) < 0) {
        // Swap
        const tmp = this.heap[idx];
        this.heap[idx] = this.heap[parentIdx];
        this.heap[parentIdx] = tmp;
        idx = parentIdx;
      } else {
        break;
      }
    }
  }

  _sinkDown(idx) {
    const len = this.heap.length;
    while (true) {
      let left = idx * 2 + 1;
      let right = idx * 2 + 2;
      let smallest = idx;

      if (left < len && this.compare(this.heap[left], this.heap[smallest]) < 0) {
        smallest = left;
      }
      if (right < len && this.compare(this.heap[right], this.heap[smallest]) < 0) {
        smallest = right;
      }

      if (smallest !== idx) {
        const tmp = this.heap[idx];
        this.heap[idx] = this.heap[smallest];
        this.heap[smallest] = tmp;
        idx = smallest;
      } else {
        break;
      }
    }
  }
}

/**
 * Extracts the Top N highest priority notifications from a list using a Min-Heap.
 * Maintains heap size at N, giving O(M log N) execution time.
 * 
 * @param {Array} notifications - Array of notifications (with or without priorityScore)
 * @param {number} n - Desired limit (10, 15, or 20)
 * @returns {Array} Top N prioritized notifications, ordered descending by priority score
 */
export function getTopNNotifications(notifications, n = 10) {
  if (!Array.isArray(notifications) || notifications.length === 0) {
    return [];
  }

  // 1. Calculate / ensure scores are present
  const items = notifications[0].priorityScore !== undefined 
    ? notifications 
    : calculatePriorityScores(notifications);

  // 2. Initialize min heap comparing priority score
  // We want to keep the elements with the largest scores in the heap.
  // A min-heap will store the SMALLEST of the largest elements at the root.
  // If size exceeds N, we pop the root (which is the smallest score in our top list).
  const heap = new MinHeap((a, b) => a.priorityScore - b.priorityScore);

  for (const item of items) {
    heap.push(item);
    if (heap.size() > n) {
      heap.pop();
    }
  }

  // 3. Extract and reverse (to get descending order)
  const result = [];
  while (heap.size() > 0) {
    result.push(heap.pop());
  }

  return result.reverse();
}
