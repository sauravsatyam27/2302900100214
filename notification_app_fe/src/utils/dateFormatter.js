/**
 * Formats a date into a clean absolute string: "Month Day, Year, Hour:Minute AM/PM"
 * 
 * @param {string|number|Date} rawDate - Date source
 * @returns {string} Formatted absolute date
 */
export function formatAbsoluteDate(rawDate) {
  if (!rawDate) return 'N/A';
  const date = new Date(rawDate);
  if (isNaN(date.getTime())) return 'Invalid Date';

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).format(date);
}

/**
 * Returns a relative time description (e.g. "Just now", "2 mins ago", "3 hrs ago", "Yesterday")
 * 
 * @param {string|number|Date} rawDate - Date source
 * @returns {string} Relative time phrase
 */
export function formatRelativeTime(rawDate) {
  if (!rawDate) return '';
  const date = new Date(rawDate);
  if (isNaN(date.getTime())) return '';

  const now = new Date();
  const secondsDiff = Math.floor((now - date) / 1000);
  
  if (secondsDiff < 0) {
    return 'Just now'; // Future dates or clock drift
  }
  
  if (secondsDiff < 60) {
    return 'Just now';
  }
  
  const minutesDiff = Math.floor(secondsDiff / 60);
  if (minutesDiff < 60) {
    return `${minutesDiff}m ago`;
  }
  
  const hoursDiff = Math.floor(minutesDiff / 60);
  if (hoursDiff < 24) {
    return `${hoursDiff}h ago`;
  }
  
  const daysDiff = Math.floor(hoursDiff / 24);
  if (daysDiff === 1) {
    return 'Yesterday';
  }
  if (daysDiff < 7) {
    return `${daysDiff}d ago`;
  }

  // Fallback to absolute date for anything older than a week
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
