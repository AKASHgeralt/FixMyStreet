import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersAPI, getToken } from '../services/api';

// We'll call admin endpoints directly here
const API_BASE = 'http://localhost:5000/api';

function GovDashboardPage() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [selected, setSelected] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const fetchAllReports = async () => {
    try {
      setLoading(true);
      const token = getToken();
      const res = await fetch(`${API_BASE}/admin/reports`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to load reports');
      setReports(data.reports || []);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchReportDetails = async (reportId) => {
    try {
      setDetailsLoading(true);
      const token = getToken();
      const res = await fetch(`${API_BASE}/admin/reports/${reportId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to load report');
      setSelected(data.report);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setDetailsLoading(false);
    }
  };

  const requestVerification = async (reportId) => {
    try {
      setMessage('');
      const token = getToken();
      const res = await fetch(`${API_BASE}/admin/reports/${reportId}/request-verification`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed to send verification request');
      setMessage('Verification request sent.');
    } catch (err) {
      setMessage(err.message);
    }
  };

  useEffect(() => {
    // If not logged in, redirect to gov login
    const token = getToken();
    if (!token) {
      navigate('/gov/login');
      return;
    }
    fetchAllReports();
  }, [navigate]);

  if (loading) {
    return (
      <div className="page-container"><div className="auth-form-container"><h2>Loading reports...</h2></div></div>
    );
  }

  return (
    <div className="page-container">
      <div className="auth-form-container" style={{ maxWidth: 1000 }}>
        <div className="auth-header">
          <h2>Government Dashboard</h2>
          <p className="auth-subtitle">Manage and verify user-submitted street issue reports</p>
        </div>
        {message && (
          <div className={`form-message ${message.includes('sent') ? 'success-message' : 'demo-message'}`}>{message}</div>
        )}

        {reports.length === 0 ? (
          <p>No reports available.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {reports.map((r) => (
              <div key={r.id} className="report-card" style={{ background: 'white', borderRadius: 12, padding: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: 0 }}>{r.title}</h3>
                    <p style={{ margin: '0.25rem 0', color: '#6b7280' }}>{r.description}</p>
                    <small>By: {r.user?.username} ({r.user?.email})</small>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <span className="status-badge" style={{ backgroundColor: r.status === 'resolved' ? '#10b981' : (r.status === 'in-progress' ? '#f59e0b' : '#ef4444') }}>{r.status}</span>
                    <button className="view-details-btn" onClick={() => fetchReportDetails(r.id)}>View</button>
                    <button className="view-details-btn" onClick={() => requestVerification(r.id)}>Request Verification</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selected && (
          <div style={{ marginTop: '1rem', background: 'white', borderRadius: 12, padding: '1rem', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0 }}>Report Details</h3>
              <button className="view-details-btn" onClick={() => setSelected(null)}>Close</button>
            </div>
            {detailsLoading ? (
              <p>Loading...</p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.75rem' }}>
                <div>
                  <p><strong>Title:</strong> {selected.title}</p>
                  <p><strong>Description:</strong> {selected.description}</p>
                  <p><strong>Status:</strong> {selected.status}</p>
                  <p><strong>Priority:</strong> {selected.priority}</p>
                  <p><strong>Location:</strong> {selected.location || '—'}</p>
                  <p><strong>Coordinates:</strong> {selected.latitude ?? '—'}, {selected.longitude ?? '—'}</p>
                  <p><strong>Reporter:</strong> {selected.user?.username} ({selected.user?.email})</p>
                  <p><strong>Created:</strong> {new Date(selected.createdAt).toLocaleString()}</p>
                </div>
                <div>
                  {selected.imageUrl ? (
                    <img src={`http://localhost:5000${selected.imageUrl}`} alt="Report" style={{ width: '100%', borderRadius: 12, objectFit: 'cover' }} />
                  ) : (
                    <div style={{ background: '#f3f4f6', borderRadius: 12, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>No image</div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default GovDashboardPage;


