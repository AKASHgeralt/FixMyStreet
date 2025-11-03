import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Dashboard.css';
import NotificationBell from '../components/NotificationBell.jsx';
import { usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const navigate = useNavigate();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [userStats, setUserStats] = useState({
    totalReports: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0
  });

  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isAuthenticated) {
      fetchDashboardData();
    }
  }, [isAuthenticated, authLoading, navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const data = await usersAPI.getDashboardStats();
      
      if (data.success) {
        setUserStats({
          totalReports: data.stats.totalReports,
          pending: data.stats.pending,
          inProgress: data.stats.inProgress,
          resolved: data.stats.resolved
        });
        setRecentReports(data.recentReports || []);
      }
    } catch (error) {
      setError(error.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Loading...</h1>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Error</h1>
          <p className="dashboard-subtitle">{error}</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'resolved':
        return '#10b981';
      case 'in-progress':
        return '#f59e0b';
      case 'pending':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'resolved':
        return 'Resolved';
      case 'in-progress':
        return 'In Progress';
      case 'pending':
        return 'Pending';
      default:
        return status;
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    };
    return colors[priority] || '#6b7280';
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="dashboard-header-content">
          <div>
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-subtitle">Welcome back! Here's an overview of your reports.</p>
          </div>
          <div className="dashboard-actions">
            <NotificationBell />
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon stat-icon-total">📊</div>
            <div className="stat-info">
              <h3 className="stat-value">{userStats.totalReports}</h3>
              <p className="stat-label">Total Reports</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-pending">⏳</div>
            <div className="stat-info">
              <h3 className="stat-value">{userStats.pending}</h3>
              <p className="stat-label">Pending</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-progress">🔄</div>
            <div className="stat-info">
              <h3 className="stat-value">{userStats.inProgress}</h3>
              <p className="stat-label">In Progress</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-resolved">✅</div>
            <div className="stat-info">
              <h3 className="stat-value">{userStats.resolved}</h3>
              <p className="stat-label">Resolved</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions-section">
          <h2 className="section-title">Quick Actions</h2>
          <div className="quick-actions-grid">
            <Link to="/submit" className="action-card">
              <div className="action-icon">📝</div>
              <div className="action-content">
                <h3>Submit New Report</h3>
                <p>Report a street issue in your area</p>
              </div>
              <div className="action-arrow">→</div>
            </Link>

            <button className="action-card" onClick={() => alert('View All Reports feature coming soon!')}>
              <div className="action-icon">📋</div>
              <div className="action-content">
                <h3>View All Reports</h3>
                <p>See all your submitted reports</p>
              </div>
              <div className="action-arrow">→</div>
            </button>

            <button className="action-card" onClick={() => alert('Track Issues feature coming soon!')}>
              <div className="action-icon">📍</div>
              <div className="action-content">
                <h3>Track Issues</h3>
                <p>Monitor issues in your neighborhood</p>
              </div>
              <div className="action-arrow">→</div>
            </button>

            <button className="action-card" onClick={() => alert('Settings feature coming soon!')}>
              <div className="action-icon">⚙️</div>
              <div className="action-content">
                <h3>Settings</h3>
                <p>Manage your account preferences</p>
              </div>
              <div className="action-arrow">→</div>
            </button>
          </div>
        </div>

        {/* Recent Reports */}
        <div className="recent-reports-section">
          <div className="section-header">
            <h2 className="section-title">Recent Reports</h2>
            <button className="view-all-btn" onClick={() => alert('View All Reports feature coming soon!')}>View All →</button>
          </div>
          <div className="reports-list">
            {recentReports.map(report => (
              <div key={report.id} className="report-card">
                <div className="report-card-header">
                  <h3 className="report-title">{report.title}</h3>
                  <div className="report-badges">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(report.status) }}
                    >
                      {getStatusLabel(report.status)}
                    </span>
                    <span 
                      className="priority-badge"
                      style={{ backgroundColor: getPriorityBadge(report.priority) }}
                    >
                      {report.priority.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="report-card-footer">
                  <span className="report-date">📅 {new Date(report.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                  <button className="view-details-btn" onClick={() => alert('Report details feature coming soon!')}>View Details →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

