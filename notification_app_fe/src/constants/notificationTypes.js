/**
 * Notification types defined by the product specifications.
 */
export const NOTIFICATION_TYPES = {
  PLACEMENT: 'placement',
  RESULT: 'result',
  EVENT: 'event'
};

/**
 * Weights assigned to notification types.
 * Placement > Result > Event
 */
export const NOTIFICATION_WEIGHTS = {
  [NOTIFICATION_TYPES.PLACEMENT]: 3,
  [NOTIFICATION_TYPES.RESULT]: 2,
  [NOTIFICATION_TYPES.EVENT]: 1
};

/**
 * Colors associated with each notification type.
 */
export const NOTIFICATION_COLORS = {
  [NOTIFICATION_TYPES.PLACEMENT]: '#6c5ce7', // Purple/Violet
  [NOTIFICATION_TYPES.RESULT]: '#00cec9',    // Turquoise/Cyan
  [NOTIFICATION_TYPES.EVENT]: '#fdcb6e'      // Yellow/Orange
};
