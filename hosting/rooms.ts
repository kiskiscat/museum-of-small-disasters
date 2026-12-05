import type { D1Database } from '@cloudflare/workers-types';
import type { room } from './schema';
import type { RoomView } from '../shared/types';
import { ApiError, requireInput } from './errors';
import { validCollection } from '../shared/collection';
export async function handleRoom(
  db: D1Database,
  method: string,
  id: string | undefined,
  action: string | undefined,
  key: string,
  body: Record<string, unknown>,
) {
  if (!id && method === 'POST') {
    const id = crypto.randomUUID(),
      key = crypto.randomUUID();
    const { title, collection } = body;
    requireInput(
      typeof title === 'string' &&
        title.trim() &&
        title.length <= 64 &&
        validCollection(collection),
      'Name the room and choose three different exhibits.',
    );
    await db
      .prepare('INSERT INTO Room(id,key,title,collection) VALUES(?,?,?,?)')
      .bind(id, key, title.trim(), JSON.stringify(collection))
      .run();
    return { id, key };
  }
  if (!id) throw new ApiError(404, 'Room not found.');
  const row = await db
    .prepare('SELECT * FROM Room WHERE id=?')
    .bind(id)
    .first<typeof room.$inferSelect>();
  if (!row) throw new ApiError(404, 'Room not found.');

  if (method === 'GET' && !action) {
    return { title: row.title, collection: JSON.parse(row.collection) } satisfies RoomView;
  }

  throw new ApiError(404, 'Unknown action.');
}
