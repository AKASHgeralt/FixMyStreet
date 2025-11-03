import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { notificationsAPI } from '../services/api';
import './NotificationBell.css';

function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const notificationRef = useRef(null);
  const buttonRef = useRef(null);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await notificationsAPI.getNotifications();
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Refresh notifications every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Calculate dropdown position when opened
  useEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const dropdownWidth = 380;
      const maxWidth = Math.min(window.innerWidth - 32, dropdownWidth);
      let right = window.innerWidth - rect.right;
      
      // On mobile, center it if it would overflow
      if (window.innerWidth < 768) {
        const centerOffset = (maxWidth - rect.width) / 2;
        right = window.innerWidth - rect.right - centerOffset;
      }
      
      setDropdownPosition({
        top: rect.bottom + 12,
        right: right
      });
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        buttonRef.current && 
        !buttonRef.current.contains(event.target) &&
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getStatusIcon = (status) => {
    switch(status) {
      case 'resolved':
        return '✅';
      case 'in-progress':
        return '🔄';
      case 'pending':
        return '⏳';
      default:
        return '📋';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <>
      <div className="notification-container">
        <button 
          ref={buttonRef}
          className="notification-bell-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Notifications"
        >
          🔔
          {unreadCount > 0 && (
            <span className="notification-badge">{unreadCount}</span>
          )}
        </button>
      </div>

      {isOpen && createPortal(
        <div 
          ref={notificationRef}
          className="notification-dropdown"
          style={{
            position: 'fixed',
            top: `${dropdownPosition.top}px`,
            right: `${dropdownPosition.right}px`,
            zIndex: 9999
          }}
        >
          <div className="notification-dropdown-header">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <span className="unread-count">{unreadCount} unread</span>
            )}
          </div>

          <div className="notification-list">
            {loading ? (
              <div className="no-notifications">
                <p>Loading notifications...</p>
              </div>
            ) : notifications.length === 0 ? (
              <div className="no-notifications">
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map(notification => (
                <div 
                  key={notification.id} 
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  onClick={async () => {
                    if (!notification.read) {
                      try {
                        await notificationsAPI.markAsRead(notification.id);
                        fetchNotifications(); // Refresh notifications
                      } catch (error) {
                        console.error('Failed to mark notification as read:', error);
                      }
                    }
                  }}
                >
                  <div className="notification-icon">
                    {getStatusIcon(notification.status)}
                  </div>
                  <div className="notification-content">
                    <p className="notification-message">{notification.message}</p>
                    <span className="notification-date">{formatDate(notification.createdAt)}</span>
                  </div>
                  {!notification.read && <div className="unread-dot"></div>}
                </div>
              ))
            )}
          </div>

          <div className="notification-footer">
            <button 
              className="mark-all-read-btn"
              onClick={async () => {
                try {
                  await notificationsAPI.markAllAsRead();
                  fetchNotifications();
                } catch (error) {
                  console.error('Failed to mark all as read:', error);
                }
              }}
            >
              Mark all as read
            </button>
            <button 
              className="view-all-notifications-btn"
              onClick={() => alert('View all notifications feature coming soon!')}
            >
              View All
            </button>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}

export default NotificationBell;

