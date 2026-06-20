import { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import API from '../api';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();
export const useNotifications = () => useContext(NotificationContext);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showPanel, setShowPanel] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    API.get('/notifications').then(res => {
      setNotifications(res.data);
      setUnreadCount(res.data.filter(n => !n.read).length);
    }).catch(() => {});

    const socket = io('/', { transports: ['websocket', 'polling'] });
    socket.on('notification', (data) => {
      setNotifications(prev => [{ ...data, _id: Date.now().toString(), read: false, createdAt: new Date().toISOString() }, ...prev]);
      setUnreadCount(c => c + 1);
    });
    return () => socket.disconnect();
  }, [user]);

  const markAllRead = async () => {
    try {
      await API.put('/notifications/read-all');
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (e) {}
  };

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, showPanel, setShowPanel, markAllRead }}>
      {children}
    </NotificationContext.Provider>
  );
}
