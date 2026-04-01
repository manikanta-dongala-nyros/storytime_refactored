import { useState, useEffect, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';

export const useSocket = (roomId: string | null) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSocket = io();
    setSocket(newSocket);

    newSocket.on('connect', () => {
      setIsConnected(true);
      if (roomId) {
        newSocket.emit('join-room', roomId);
      }
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
    });

    return () => {
      newSocket.close();
    };
  }, [roomId]);

  return { socket, isConnected };
};
