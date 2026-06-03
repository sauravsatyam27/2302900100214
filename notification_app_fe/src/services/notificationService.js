import api from './api';

/**
 * Fetches notifications from the evaluation service.
 * Supports query parameters for:
 * - notification_type (e.g. 'placement', 'result', 'event')
 * - page
 * - limit
 * 
 * @param {object} params - Request query parameters
 * @returns {Promise<object>} Parsed API payload containing notification entries and metadata
 */
export async function getNotifications(params = {}) {
  const page = Number(params.page !== undefined ? params.page : 1);
  const limit = Number(params.limit !== undefined ? params.limit : 10);
  const type = params.type && params.type !== 'all' ? params.type.trim().toLowerCase() : null;

  const API_LIMIT = 10;
  
  // Calculate index range and match them to API page bounds
  const startIdx = (page - 1) * limit;
  const endIdx = startIdx + limit;
  
  const startPage = Math.floor(startIdx / API_LIMIT) + 1;
  const endPage = Math.floor((endIdx - 1) / API_LIMIT) + 1;

  const promises = [];
  for (let p = startPage; p <= endPage; p++) {
    const queryParams = { page: p, limit: API_LIMIT };
    if (type) {
      queryParams.notification_type = type.charAt(0).toUpperCase() + type.slice(1);
    }
    promises.push(api.get('/notifications', { params: queryParams }).then(res => ({ page: p, data: res.data })));
  }

  // Fetch batches in parallel
  const results = await Promise.all(promises);
  results.sort((a, b) => a.page - b.page);

  let allItems = [];
  let totalCount = 0;

  for (const res of results) {
    const data = res.data;
    let items = [];
    if (Array.isArray(data)) {
      items = data;
      totalCount = Math.max(totalCount, data.length);
    } else if (data && typeof data === 'object') {
      items = data.notifications || data.data || data.items || [];
      totalCount = Math.max(totalCount, data.total !== undefined ? data.total : (data.totalCount || items.length));
    }
    allItems = allItems.concat(items);
  }

  // Extract requested range slice
  const offset = (startPage - 1) * API_LIMIT;
  const localStart = startIdx - offset;
  const localEnd = endIdx - offset;
  const slicedItems = allItems.slice(localStart, localEnd);

  // Normalize API field casing discrepancies
  const normalizedItems = slicedItems.map(item => {
    if (!item) return item;
    return {
      id: item.id || item.ID || '',
      notification_type: (item.notification_type || item.Type || 'event').toLowerCase(),
      message: item.message || item.Message || '',
      created_at: item.created_at || item.Timestamp || ''
    };
  });

  return {
    notifications: normalizedItems,
    total: totalCount,
    page,
    limit
  };
}
