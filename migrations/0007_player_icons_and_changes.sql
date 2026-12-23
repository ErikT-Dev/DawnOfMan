ALTER TABLE accounts ADD COLUMN icon TEXT NOT NULL
DEFAULT '{"picture":"wolf-head","color":"#ffffff","background":"#1a1a1a"}';

UPDATE accounts SET icon = json_object(
  'picture', json_extract(
    '["badger","bear-head","beaver","bison","boar","deer","dragonfly","eagle-head","fox-head","frog","goat","goose","hedgehog","heron","horse-head","hyena-head","lion","lynx-head","mammoth","owl","rabbit","ram-profile","raven","saber-toothed-cat-head","snake","squirrel","stag-head","swan","tiger-head","tortoise","walrus-head","wolf-head"]',
    '$[' || abs(random() % 32) || ']'
  ),
  'color', '#ffffff',
  'background', printf('#%02x%02x%02x', abs(random() % 97), abs(random() % 97), abs(random() % 97))
);

UPDATE rooms SET players = (
  SELECT json_group_array(
    json_set(place.value, '$.icon', json(accounts.icon)) ORDER BY place.key
  )
  FROM json_each(rooms.players) AS place
  JOIN accounts ON accounts.id = place.value ->> 'account'
)
WHERE NOT EXISTS (
  SELECT 1 FROM json_each(rooms.players) AS place
  WHERE place.value ->> 'account' NOT IN (SELECT id FROM accounts)
);

CREATE TABLE profile_changes (
  account_id TEXT NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  changed_at INTEGER NOT NULL,
  id TEXT NOT NULL,
  PRIMARY KEY (account_id, kind, changed_at, id)
) WITHOUT ROWID;

CREATE INDEX profile_changes_by_time ON profile_changes (changed_at);
