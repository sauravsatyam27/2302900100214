# Campus Notifications System Design

This document details the system design, core logic, architecture, and data flows of the AffordMed Campus Notifications Portal.

---

## 1. System Overview

The Campus Notifications Application is a production-ready dashboard that aggregates updates from placement cells, examinations controllers, and student council bodies. It organizes announcements into structural grids, highlights high-priority updates, tracks reading status, and logs runtime events using a dedicated telemetry middleware.

---

## 2. Architecture Diagram

```mermaid
graph TD
    subgraph Browser Context (Vite & React)
        App[App.jsx] --> ThemeProvider[Theme Provider]
        App --> Provider[NotificationProvider]
        Provider --> Hooks[useLocalStorage / useNotifications]
        
        subgraph Dashboard UI Layout
            Dashboard[Dashboard.jsx]
            Header[Header.jsx]
            Sidebar[Sidebar.jsx]
            Stats[StatsCards.jsx]
            Filters[FilterBar.jsx]
            Feed[NotificationList.jsx]
            Priority[PriorityNotifications.jsx]
            Pagination[PaginationBar.jsx]
        end
        
        Provider --> Dashboard
        Dashboard --> Header
        Dashboard --> Sidebar
        Dashboard --> Stats
        Dashboard --> Filters
        Dashboard --> Feed
        Dashboard --> Priority
        Dashboard --> Pagination
    end

    subgraph Service Layer
        API_Client[Axios Client: api.js]
        Service[notificationService.js]
        LoggerPackage[logging_middleware / logger.js]
    end

    subgraph Evaluation Service API (External)
        BE_Notification_API[GET /evaluation-service/notifications]
        BE_Log_API[POST /evaluation-service/logs]
    end

    Provider --> Service
    Service --> API_Client
    API_Client --> BE_Notification_API
    
    Provider --> LoggerPackage
    LoggerPackage --> BE_Log_API
```

---

## 3. Component Hierarchy

```
App.jsx (Root & Styling Themes)
└── NotificationProvider (React Context State Manager)
    └── Dashboard.jsx (Grid Framework / Layout Coordinator)
        ├── Header.jsx (Top navigation bar / Refresh controls)
        ├── Sidebar.jsx (Primary menu drawer / limits)
        ├── StatsCards.jsx (Current unread / category aggregates)
        ├── FilterBar.jsx (Immediate category tabs / Mark All action)
        ├── Grid (Columns wrapper)
        │   ├── Left Column
        │   │   ├── NotificationList.jsx (Filtered scrollable announcements feed)
        │   │   │   └── NotificationCard.jsx (ANN card view)
        │   │   └── PaginationBar.jsx (Previous / Page limit selectors)
        │   └── Right Column
        │       └── PriorityNotifications.jsx (Min-Heap prioritized view)
        │           └── NotificationCard.jsx (Priority styled cards)
        └── ErrorState.jsx / LoadingSkeleton.jsx (Visual fallback layers)
```

---

## 4. API Flow

1. **Request Interceptor**: Centralized Axios client reads configuration from `.env` variables, appends the bearer token `Authorization: Bearer <Token>` dynamically to outgoing HTTP headers.
2. **Response Interceptor**: Intercepts HTTP errors (timeouts, network issues, status code blocks) and pipes error alerts directly into the reusable `logging_middleware`.
3. **Async Fetching**: Hook actions trigger data fetches from the Remote API (`GET /notifications`).
4. **Data Normalization**: Cleans differences in response formats (e.g. direct arrays vs nested object arrays), preparing them for sorting and rendering.

---

## 5. Priority Calculation Logic

The priority score determines the relative importance of a notification for student visibility:
$$\text{priorityScore} = (\text{typeWeight} \times 1000) + \text{recencyScore}$$

### Weights by Type:
* **Placement** = `3`
* **Result** = `2`
* **Event** = `1`

### Recency Normalization:
To guarantee that placement updates outrank exam results, and results outrank general events, the `recencyScore` is normalized to the range `[0, 999]` relative to the oldest and newest items in the current batch:
$$\text{recencyScore} = \left(\frac{\text{timestamp} - \text{minTimestamp}}{\text{maxTimestamp} - \text{minTimestamp}}\right) \times 999$$
*If all timestamps are identical, `recencyScore = 999`.*

This maps the priority score ranges as follows:
- **Placements**: `3000` to `3999`
- **Results**: `2000` to `2999`
- **Events**: `1000` to `1999`

Newer notifications are assigned a higher `recencyScore` and sort first within their respective weights.

---

## 6. Read / Unread Strategy

- **Identification**: Uniquely identifier keys (`id`) are tracked in a hash map `readIds = { [id]: true }`.
- **Badge Highlights**: Unread notifications are decorated with animated glowing borders, "New" status tags, and pulsing badges.
- **Priority Sync**: When an item is marked as read, it is immediately filtered out of the active priority updates queue to focus student attention on other unread priority announcements.

---

## 7. Pagination Design

- **Server-driven Pagination**: Page states are dispatched as `page` and `limit` parameters to the API request to prevent loading unnecessary rows.
- **Controls**: Includes previous, next, page numbers, and records-per-page selector, with interactive button locks that trigger during active API loads.

---

## 8. Filtering Design

- **Parameter-driven Filtering**: Tab changes map category types (`all`, `placement`, `result`, `event`) directly to the API `notification_type` query parameters.
- **Immediate Response**: Triggers state resets to page 1 and prompts an immediate background fetch, updating results dynamically.

---

## 9. Responsive Design Strategy

The application layout uses fluid CSS variables, responsive typography, and Material UI grid breakpoints:
- **Mobile** (`320px` - `767px`): Top AppBar displays a hamburger button. The navigation sidebar shifts to a hidden slide-out sliding drawer. Cards and columns expand to occupy a single full-width column, with touch-friendly actions.
- **Tablet** (`768px` - `1023px`): Sidebar remains dynamic. The dashboard layout flows into a responsive grid with main content and priority components stacking nicely.
- **Desktop** (`1024px` - `1440px`+): The navigation sidebar is pinned in place. The main content is split into a multi-column dashboard: Left 8-columns for paginated feeds, Right 4-columns for priority lists.
- **Refinement**: Overflow properties, custom scrollbar footprints, and max-widths prevent any horizontal scrolling.

---

## 10. Error Handling Strategy

- **Visual States**: The `ErrorState` component displays structured details for different classes of failure:
  - **401/403 Status**: Alerts users of missing API keys.
  - **Connection/Timeout Failure**: Visual offline screen with manual retry buttons.
- **Background Failures**: Background refreshes that fail preserve active screen data and trigger non-intrusive red snackbar alerts.

---

## 11. Logging Middleware Design

The logging package is placed in `logging_middleware/` and is fully decoupled:
- **Validators**: Verifies that the stack name (`frontend`/`backend`) and log level (`debug`/`info`/`warn`/`error`/`fatal`) are lowercase strings.
- **Logger API**: Axios sends logs to `/evaluation-service/logs` using the token environment variables.
- **Integration**: The React app imports the helper directly (`import { Log } from "../../logging_middleware"`) to log application lifecycle actions.

---

## 12. LocalStorage Design

The custom hook `useLocalStorage` synchronizes states (such as `readIds` and `topNLimit`) with the browser database. It wraps serializations inside safe `try-catch` structures to avoid application crash loops if storage limits are reached.

---

## 13. Scalability Considerations

- **O(1) Status Check**: Storing read state in a key-value hash map provides instantaneous read check lookups.
- **Event-driven Logging**: Logs are fired asynchronously to avoid blocking the main javascript render execution thread.
- **Auto-Refresh Buffers**: Requests are debounced during category changes to prevent spamming backends during fast navigation.

---

## 14. Top N Notification Strategy

To prevent students from missing announcements, the dashboard displays the highest priority unread updates. Setting the Top $N$ value ($10$, $15$, or $20$) dynamically controls the count of priority cards rendered on the page.

---

## 15. Min Heap / Priority Queue Explanation

A Min-Heap data structure is used to retrieve the Top $N$ priority updates:

### Why Min Heap is Ideal:
- If we sorted all $M$ notifications in memory to get the Top $N$, it would take $O(M \log M)$ time.
- By maintaining a Min-Heap of size $N$, we iterate through the list of notifications, pushing items into the heap. If the heap size exceeds $N$, we pop the root element (which represents the lowest priority score currently in our top pool).
- The operation takes $O(M \log N)$ time.
- Because $N$ ($10$, $15$, $20$) is small, $O(M \log N)$ is extremely fast, uses minimal memory ($O(N)$ space), and scales efficiently even if thousands of updates arrive.

---

## 16. Future Improvements

1. **WebSocket Synchronization**: Upgrade the 30-second interval polling to a WebSocket hook for instant notifications.
2. **Offline Mode**: Cache the notification payloads inside IndexedDB so the portal can be viewed offline.
3. **Category Subscriptions**: Let students customize their notifications by subscribing only to relevant categories.
