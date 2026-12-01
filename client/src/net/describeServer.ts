/** Ask a server, before anything is mounted or signed in, which game version it plays. */

import { decode, encode, INBOUND, OUTBOUND } from './messages';

export interface DescribeSocket {
  onopen: (() => void) | null;
  onmessage: ((event: { data: unknown }) => void) | null;
  onerror: (() => void) | null;
  onclose: (() => void) | null;
  send(data: string): void;
  close(): void;
}

/** Own choice: long enough for a slow link, short enough that a server too old to answer does not hold up the boot. */
export const DESCRIBE_PATIENCE_MS = 5000;

/** The server's game version, or null when it cannot be reached or does not say. */
export function describeServer(
  url: string,
  createSocket: (url: string) => DescribeSocket = u => new WebSocket(u) as unknown as DescribeSocket,
  patienceMs = DESCRIBE_PATIENCE_MS,
): Promise<string | null> {
  return new Promise(resolve => {
    let socket: DescribeSocket;
    try {
      socket = createSocket(url);
    } catch {
      resolve(null);
      return;
    }
    let settled = false;
    const finish = (version: string | null): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      socket.onopen = socket.onmessage = socket.onerror = socket.onclose = null;
      try {
        socket.close();
      } catch {
        // Already closing.
      }
      resolve(version);
    };
    const timer = setTimeout(() => finish(null), patienceMs);
    socket.onopen = () => socket.send(encode(OUTBOUND.describe, 0, {}));
    socket.onmessage = event => {
      if (typeof event.data !== 'string') return;
      try {
        const envelope = decode(event.data);
        if (envelope.type !== INBOUND.described) return;
        const version = envelope.payload.gameVersion;
        finish(typeof version === 'string' && version.length > 0 ? version : null);
      } catch {
        finish(null);
      }
    };
    socket.onerror = () => finish(null);
    socket.onclose = () => finish(null);
  });
}
