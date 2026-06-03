import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { getNotifications } from '../services/notificationService';
import { calculatePriorityScores, getTopNNotifications } from '../utils/priorityCalculator';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Log } from '../../../logging_middleware';

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  // 1. Core States
  const [notifications, setNotifications] = useState([]);
  const [priorityNotifications, setPriorityNotifications] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  
  // 2. Control States (Pagination & Filters)
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [filterType, setFilterType] = useState('all');
  const [topNLimit, setTopNLimit] = useLocalStorage('top_n_limit', 10);
  const [themeMode, setThemeMode] = useLocalStorage('theme_mode', 'dark');
  
  // 3. Read/Unread state persistence
  // Map of { [id]: true } for quick lookup
  const [readIds, setReadIds] = useLocalStorage('read_notification_ids', {});

  // 4. Loading, Error and Refresh states
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(true);
  const [lastRefreshedAt, setLastRefreshedAt] = useState(null);

  // Prevent multiple double-mounting triggers on startup
  const startupLogged = useRef(false);

  // --- LOGGING HELPERS ---
  const triggerLog = useCallback(async (level, packageName, message) => {
    try {
      await Log('frontend', level, packageName, message);
    } catch (err) {
      console.warn('Logging failure:', err.message);
    }
  }, []);

  // --- APPLICATION STARTUP LOG ---
  useEffect(() => {
    if (!startupLogged.current) {
      startupLogged.current = true;
      triggerLog('info', 'application', 'Application initialized successfully on port 3000');
    }
  }, [triggerLog]);

  // --- FETCH OPERATIONS ---
  const fetchNotificationsData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setIsRefreshing(true);
      await triggerLog('info', 'notifications', 'Auto refresh trigger: starting background sync');
    } else {
      setIsLoading(true);
      await triggerLog('info', 'notifications', `Notification fetch started for [Type: ${filterType}, Page: ${currentPage}, Limit: ${limit}]`);
    }

    try {
      // 1. Fetch paginated list
      const paginatedResult = await getNotifications({
        type: filterType,
        page: currentPage,
        limit: limit
      });

      // 2. Fetch a larger batch (e.g. recent 80 items) to calculate the global Top N Priorities
      // This is crucial because priority is global, not just relative to the current small page
      const priorityPoolResult = await getNotifications({
        type: 'all',
        page: 1,
        limit: 80
      });

      // Ensure read state is preserved by removing duplicates and computing scores
      const processedPaginated = calculatePriorityScores(paginatedResult.notifications);
      
      // Calculate top N priorities from the larger pool of recent notifications
      const processedPriorityPool = calculatePriorityScores(priorityPoolResult.notifications);
      
      // Filter out notifications that are read from the priority list to show unread priorities first
      const unreadPriorityPool = processedPriorityPool.filter(item => !readIds[item.id]);
      
      // If there aren't enough unread notifications to fill the Top N, fill with read notifications
      const priorityPool = unreadPriorityPool.length > 0 
        ? unreadPriorityPool 
        : processedPriorityPool;

      const topN = getTopNNotifications(priorityPool, topNLimit);

      // 3. Update states
      setNotifications(processedPaginated);
      setPriorityNotifications(topN);
      setTotalItems(paginatedResult.total);
      setError(null);
      setLastRefreshedAt(new Date());

      // Logs
      if (isRefresh) {
        await triggerLog('info', 'notifications', 'Auto refresh success: synchronization complete');
      } else {
        await triggerLog('info', 'notifications', `Notification fetch success: retrieved ${paginatedResult.notifications.length} records`);
      }

      await triggerLog('info', 'priority-calculator', `Priority calculation complete: computed scores for ${priorityPool.length} notifications, extracted Top ${topNLimit}`);

    } catch (err) {
      let status = err.response ? err.response.status : null;
      let errMsg = err.message || 'Unknown network error';
      setError(errMsg);

      if (status === 401 || status === 403) {
        await triggerLog('error', 'authorization', `Unauthorized access: check VITE_NOTIFICATION_API_TOKEN configuration`);
      } else if (err.code === 'ECONNABORTED' || !err.response) {
        await triggerLog('warn', 'network', `Network failure: Connection failed or timed out: ${errMsg}`);
      } else {
        await triggerLog('error', 'api', `Notification fetch failure: ${errMsg}`);
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, [filterType, currentPage, limit, topNLimit, readIds, triggerLog]);

  // Trigger fetch on query change
  useEffect(() => {
    fetchNotificationsData();
  }, [fetchNotificationsData]);

  // --- AUTO REFRESH LOOP ---
  useEffect(() => {
    let timer;
    if (autoRefreshEnabled) {
      timer = setInterval(() => {
        fetchNotificationsData(true);
      }, 30000); // 30 seconds
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [autoRefreshEnabled, fetchNotificationsData]);

  // --- ACTIONS ---
  
  // Filter change handler
  const changeFilterType = useCallback(async (newType) => {
    setFilterType(newType);
    setCurrentPage(1); // Reset page on filter swap
    await triggerLog('info', 'filters', `Filter changes: category set to '${newType}'`);
  }, [triggerLog]);

  // Page change handler
  const changePage = useCallback(async (newPage) => {
    setCurrentPage(newPage);
    await triggerLog('info', 'pagination', `Pagination changes: current page set to ${newPage}`);
  }, [triggerLog]);

  // Page limit handler
  const changeLimit = useCallback(async (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
    await triggerLog('info', 'pagination', `Pagination changes: page limit set to ${newLimit}`);
  }, [triggerLog]);

  // Change Top N value
  const changeTopNLimit = useCallback(async (newLimit) => {
    setTopNLimit(newLimit);
    await triggerLog('info', 'priority-calculator', `Priority configuration changes: Top N capacity set to Top ${newLimit}`);
  }, [setTopNLimit, triggerLog]);

  // Mark single notification as read
  const markAsRead = useCallback(async (id) => {
    setReadIds(prev => ({ ...prev, [id]: true }));
    await triggerLog('info', 'interactions', `Mark notification as read: ID ${id}`);
    
    // Dynamically remove from the priority display, or recalculate to replace it
    setPriorityNotifications(prev => prev.filter(item => item.id !== id));
  }, [setReadIds, triggerLog]);

  // Mark all notifications on screen as read
  const markAllAsRead = useCallback(async () => {
    const newReadIds = { ...readIds };
    notifications.forEach(item => {
      newReadIds[item.id] = true;
    });
    setReadIds(newReadIds);
    await triggerLog('info', 'interactions', `Mark all notifications as read: updated ${notifications.length} item statuses`);
    
    // Remove read items from the priority list
    setPriorityNotifications([]);
  }, [readIds, notifications, setReadIds, triggerLog]);

  const toggleTheme = useCallback(() => {
    setThemeMode(prev => prev === 'dark' ? 'light' : 'dark');
  }, [setThemeMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  return (
    <NotificationContext.Provider value={{
      notifications,
      priorityNotifications,
      totalItems,
      currentPage,
      limit,
      filterType,
      topNLimit,
      readIds,
      isLoading,
      isRefreshing,
      error,
      autoRefreshEnabled,
      lastRefreshedAt,
      themeMode,
      toggleTheme,
      changeFilterType,
      changePage,
      changeLimit,
      changeTopNLimit,
      markAsRead,
      markAllAsRead,
      setAutoRefreshEnabled,
      refreshManual: () => fetchNotificationsData(false)
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
