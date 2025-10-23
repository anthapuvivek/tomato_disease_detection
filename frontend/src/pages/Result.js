import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { 
  ArrowLeft, 
  Download, 
  Share2, 
  Leaf, 
  AlertTriangle, 
  CheckCircle,
  Loader,
  Info
} from 'lucide-react';
import { getRecommendations, saveDetectionResult } from '../services/api';
import './Result.css';

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const { detectionResult, imagePreview } = location.state || {};

  useEffect(() => {
    if (!detectionResult) {
      navigate('/upload');
      return;
    }

    // Load recommendations for the detected disease
    loadRecommendations();
  }, [detectionResult, navigate]);

  const loadRecommendations = async () => {
    if (!detectionResult?.disease) return;

    setLoading(true);
    try {
      const response = await getRecommendations(detectionResult.disease);
      setRecommendations(response.recommendations || []);
    } catch (error) {
      console.error('Error loading recommendations:', error);
      toast.error('Failed to load fertilizer recommendations');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveResult = async () => {
    if (saved) return;

    try {
      const resultData = {
        image: imagePreview,
        disease: detectionResult.disease,
        confidence: detectionResult.confidence,
        recommendations: recommendations,
        timestamp: new Date().toISOString()
      };

      await saveDetectionResult(resultData);
      setSaved(true);
      toast.success('Result saved to history!');
    } catch (error) {
      console.error('Error saving result:', error);
      toast.error('Failed to save result');
    }
  };

  const handleDownload = () => {
    // Create a simple text report
    const report = `
Tomato Disease Detection Report
============================

Disease: ${detectionResult.disease}
Confidence: ${(detectionResult.confidence * 100).toFixed(1)}%
Date: ${new Date().toLocaleDateString()}

Fertilizer Recommendations:
${recommendations.map((rec, index) => 
  `${index + 1}. ${rec.name} - ${rec.dosage}`
).join('\n')}
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tomato-disease-report-${Date.now()}.txt`;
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

  const severity = getDiseaseSeverity(detectionResult?.confidence || 0);
  const SeverityIcon = severity.icon;

  if (!detectionResult) {
    return (
      <div className="result-page">
        <div className="container">
          <div className="error-state">
            <h2>No Detection Result Found</h2>
            <p>Please upload an image first.</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/upload')}
            >
              Upload Image
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="result-page">
      <div className="container">
        <div className="result-header">
          <button 
            className="back-btn"
            onClick={() => navigate('/upload')}
          >
            <ArrowLeft size={20} />
            Back to Upload
          </button>
          
          <div className="result-actions">
            <button 
              className="btn btn-secondary"
              onClick={handleDownload}
            >
              <Download size={18} />
              Download Report
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleSaveResult}
              disabled={saved}
            >
              {saved ? (
                <>
                  <CheckCircle size={18} />
                  Saved
                </>
              ) : (
                'Save to History'
              )}
            </button>
          </div>
        </div>

        <div className="result-content">
          <div className="detection-result">
            <div className="result-card">
              <div className="disease-info">
                <div className="disease-header">
                  <h2 className="disease-name">{detectionResult.disease}</h2>
                  <div 
                    className="severity-badge"
                    style={{ backgroundColor: severity.color }}
                  >
                    <SeverityIcon size={16} />
                    {severity.level} Confidence
                  </div>
                </div>
                
                <div className="confidence-bar">
                  <div className="confidence-label">
                    Confidence: {(detectionResult.confidence * 100).toFixed(1)}%
                  </div>
                  <div className="confidence-track">
                    <div 
                      className="confidence-fill"
                      style={{ 
                        width: `${detectionResult.confidence * 100}%`,
                        backgroundColor: severity.color
                      }}
                    />
                  </div>
                </div>
              </div>

              {imagePreview && (
                <div className="result-image">
                  <img src={imagePreview} alt="Detected disease" />
                </div>
              )}
            </div>
          </div>

          <div className="recommendations-section">
            <h3 className="section-title">
              <Leaf size={24} />
              Fertilizer Recommendations
            </h3>
            
            {loading ? (
              <div className="loading-state">
                <Loader className="loading-spinner" />
                <p>Loading recommendations...</p>
              </div>
            ) : recommendations.length > 0 ? (
              <div className="recommendations-grid">
                {recommendations.map((rec, index) => (
                  <div key={index} className="recommendation-card">
                    <div className="rec-header">
                      <h4 className="rec-name">{rec.name}</h4>
                      <div className="rec-type">{rec.type}</div>
                    </div>
                    
                    <div className="rec-details">
                      <div className="rec-dosage">
                        <strong>Dosage:</strong> {rec.dosage}
                      </div>
                      <div className="rec-application">
                        <strong>Application:</strong> {rec.application}
                      </div>
                      {rec.frequency && (
                        <div className="rec-frequency">
                          <strong>Frequency:</strong> {rec.frequency}
                        </div>
                      )}
                    </div>
                    
                    {rec.benefits && (
                      <div className="rec-benefits">
                        <strong>Benefits:</strong> {rec.benefits}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-recommendations">
                <Info size={48} />
                <p>No specific fertilizer recommendations available for this disease.</p>
                <p>Consider consulting with a local agricultural expert.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Result;
