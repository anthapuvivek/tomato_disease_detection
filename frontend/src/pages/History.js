import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { 
  Trash2, 
  Eye, 
  Download, 
  Calendar, 
  AlertTriangle,
  CheckCircle,
  Loader,
  History as HistoryIcon
} from 'lucide-react';
import { getHistory, deleteHistoryItem } from '../services/api';
import './History.css';

const History = () => {
  const [historyItems, setHistoryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);
      const response = await getHistory();
      setHistoryItems(response.history || []);
    } catch (error) {
      console.error('Error loading history:', error);
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    try {
      setDeletingId(id);
      await deleteHistoryItem(id);
      setHistoryItems(prev => prev.filter(item => item.id !== id));
      toast.success('Item deleted successfully');
    } catch (error) {
      console.error('Error deleting item:', error);
      toast.error('Failed to delete item');
    } finally {
      setDeletingId(null);
    }
  };

  const handleViewDetails = (item) => {
    // Navigate to result page with the item data
    window.location.href = `/result?history=true&id=${item.id}`;
  };

  const handleDownloadReport = (item) => {
    const report = `
Tomato Disease Detection Report
============================

Disease: ${item.disease}
Confidence: ${(item.confidence * 100).toFixed(1)}%
Date: ${new Date(item.timestamp).toLocaleDateString()}

Fertilizer Recommendations:
${item.recommendations?.map((rec, index) => 
  `${index + 1}. ${rec.name} - ${rec.dosage}`
).join('\n') || 'No recommendations available'}
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tomato-disease-report-${item.id}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getDiseaseSeverity = (confidence) => {
    if (confidence >= 0.8) return { level: 'High', color: 'var(--accent-red)', icon: AlertTriangle };
    if (confidence >= 0.6) return { level: 'Medium', color: 'var(--accent-yellow)', icon: AlertTriangle };
    return { level: 'Low', color: 'var(--light-green)', icon: CheckCircle };
  };

  if (loading) {
    return (
      <div className="history-page">
        <div className="container">
          <div className="loading-state">
            <Loader className="loading-spinner" />
            <p>Loading history...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="container">
        <div className="history-header">
          <h1 className="page-title">
            <HistoryIcon size={32} />
            Detection History
          </h1>
          <p className="page-subtitle">
            View and manage your previous disease detections
          </p>
        </div>

        {historyItems.length === 0 ? (
          <div className="empty-state">
            <HistoryIcon size={64} />
            <h3>No History Yet</h3>
            <p>Your detection history will appear here after you upload and analyze images.</p>
            <a href="/upload" className="btn btn-primary">
              Upload Your First Image
            </a>
          </div>
        ) : (
          <div className="history-content">
            <div className="history-stats">
              <div className="stat-card">
                <h3>{historyItems.length}</h3>
                <p>Total Detections</p>
              </div>
              <div className="stat-card">
                <h3>
                  {historyItems.filter(item => item.confidence >= 0.8).length}
                </h3>
                <p>High Confidence</p>
              </div>
              <div className="stat-card">
                <h3>
                  {new Set(historyItems.map(item => item.disease)).size}
                </h3>
                <p>Unique Diseases</p>
              </div>
            </div>

            <div className="history-list">
              {historyItems.map((item) => {
                const severity = getDiseaseSeverity(item.confidence);
                const SeverityIcon = severity.icon;
                
                return (
                  <div key={item.id} className="history-item">
                    <div className="item-image">
                      <img 
                        src={item.image} 
                        alt="Detection result" 
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                    
                    <div className="item-details">
                      <div className="item-header">
                        <h3 className="disease-name">{item.disease}</h3>
                        <div 
                          className="severity-badge"
                          style={{ backgroundColor: severity.color }}
                        >
                          <SeverityIcon size={14} />
                          {severity.level}
                        </div>
                      </div>
                      
                      <div className="item-meta">
                        <div className="confidence">
                          <span>Confidence: </span>
                          <strong>{(item.confidence * 100).toFixed(1)}%</strong>
                        </div>
                        <div className="timestamp">
                          <Calendar size={14} />
                          {new Date(item.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                      
                      {item.recommendations && item.recommendations.length > 0 && (
                        <div className="recommendations-preview">
                          <strong>Fertilizers:</strong> {item.recommendations.length} recommendations
                        </div>
                      )}
                    </div>
                    
                    <div className="item-actions">
                      <button 
                        className="action-btn view-btn"
                        onClick={() => handleViewDetails(item)}
                        title="View Details"
                      >
                        <Eye size={18} />
                      </button>
                      
                      <button 
                        className="action-btn download-btn"
                        onClick={() => handleDownloadReport(item)}
                        title="Download Report"
                      >
                        <Download size={18} />
                      </button>
                      
                      <button 
                        className="action-btn delete-btn"
                        onClick={() => handleDelete(item.id)}
                        disabled={deletingId === item.id}
                        title="Delete Item"
                      >
                        {deletingId === item.id ? (
                          <Loader size={18} className="loading-spinner" />
                        ) : (
                          <Trash2 size={18} />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
