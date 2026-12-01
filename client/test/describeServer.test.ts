import { describe, expect, it } from 'vitest';

import { describeServer, type DescribeSocket } from '../src/net/describeServer';

class Socket implements DescribeSocket {
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: unknown }) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;
  sent: string[] = [];
  closed = false;
  send(data: string): void {
    this.sent.push(data);
  }
  close(): void {
    this.closed = true;
  }
}

describe('describeServer', () => {
  it('asks once the socket opens and answers with the version the server names', async () => {
    const socket = new Socket();
    const answer = describeServer('ws://server', () => socket);
    socket.onopen?.();
    expect(JSON.parse(socket.sent[0]).type).toBe('session.describe');
    socket.onmessage?.({
      data: JSON.stringify({ type: 'session.described', sequence: 0, payload: { gameVersion: '4.2.21' } }),
    });

    expect(await answer).toBe('4.2.21');
    expect(socket.closed).toBe(true);
  });

  it('answers null when the server closes without saying', async () => {
    const socket = new Socket();
    const answer = describeServer('ws://server', () => socket);
    socket.onclose?.();
    expect(await answer).toBeNull();
  });

  it('answers null when the server stays silent', async () => {
    const socket = new Socket();
    expect(await describeServer('ws://server', () => socket, 10)).toBeNull();
  });
});
