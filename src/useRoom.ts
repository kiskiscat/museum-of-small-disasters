import type { RoomView } from '../shared/types';
import { roomId, roomLink, request, message } from './client';
import { useEffect, useRef, useState } from 'react';
export function useRoom() {
  const [view, setView] = useState<RoomView | null>(null);
  const [actionError, setError] = useState('');
  const [readError, setReadError] = useState('');
  const error = actionError || readError;
  const [busy, setBusy] = useState(false);
  const revision = useRef(0);
  async function refresh() {
    if (!roomId) return;
    const version = ++revision.current;
    try {
      const next = await request<RoomView>('/' + encodeURIComponent(roomId));
      if (version === revision.current) {
        setView(next);
        setReadError('');
      }
    } catch (e) {
      if (version === revision.current) setReadError(message(e));
    }
  }
  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function poll() {
      await refresh();
      if (active) timer = setTimeout(poll, 900);
    }
    if (roomId) void poll();
    return () => {
      active = false;
      revision.current++;
      clearTimeout(timer);
    };
  }, []);
  async function act(action: string, body?: unknown) {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      if (!roomId) {
        const created = await request<{ id: string; key: string }>('', 'POST', body);
        location.assign(roomLink(created.id, created.key));
      } else {
        await request('/' + encodeURIComponent(roomId) + '/' + action, 'POST', body);
        await refresh();
      }
    } catch (e) {
      setError(message(e));
    } finally {
      setBusy(false);
    }
  }
  return { view, busy, error, act, roomId, roomLink };
}
