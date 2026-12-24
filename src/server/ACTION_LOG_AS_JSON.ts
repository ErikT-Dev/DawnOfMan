export const ACTION_LOG_AS_JSON = `(SELECT json_group_array(
  json_object('actionId', action_id, 'action', json(action)) ORDER BY position
) FROM action_log)`;
