import React from 'react';
import { Link } from 'react-router-dom';
import { Upload, History, Info, Leaf, Shield, Zap } from 'lucide-react';
import './Home.css';

const Home = () => {
  const features = [
    {
      icon: Upload,
      title: 'Easy Upload',
      description: 'Simply upload a photo of your tomato leaf and get instant disease detection.'
    },
    {
      icon: Shield,
      title: 'Accurate Detection',
      description: 'Our AI model provides reliable disease identification with confidence scores.'
    },
    {
      icon: Leaf,
      title: 'Fertilizer Recommendations',
      description: 'Get personalized fertilizer suggestions based on detected diseases.'
    },
    {
      icon: History,
      title: 'Track History',
      description: 'Keep track of all your previous detections and recommendations.'
    }
  ];

  const benefits = [
    'Early disease detection saves your crops',
    'Precise fertilizer recommendations for optimal growth',
    'Expert cultivation tips and best practices',
    'Track your garden\'s health over time'
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Detect Tomato Diseases with AI
            </h1>
            <p className="hero-subtitle">
              Upload a photo of your tomato leaf and get instant disease detection 
              with personalized fertilizer recommendations to keep your plants healthy.
            </p>
            <div className="hero-actions">
              <Link to="/upload" className="btn btn-primary btn-large">
                <Upload size={20} />
                Start Detection
              </Link>
              <Link to="/about" className="btn btn-secondary btn-large">
                <Info size={20} />
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="tomato-illustration">
              🍅
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <div className="benefits-content">
            <div className="benefits-text">
              <h2 className="section-title">Why Choose Our App?</h2>
              <ul className="benefits-list">
                {benefits.map((benefit, index) => (
                  <li key={index} className="benefit-item">
                    <Zap size={20} className="benefit-icon" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link to="/upload" className="btn btn-primary">
                Get Started Now
              </Link>
            </div>
            <div className="benefits-image">
              <div className="garden-illustration">
                🌱
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Protect Your Tomatoes?</h2>
            <p className="cta-subtitle">
              Join thousands of gardeners who trust our AI-powered disease detection.
            </p>
            <div className="cta-actions">
              <Link to="/upload" className="btn btn-primary btn-large">
                Upload Your First Image
              </Link>
              <Link to="/history" className="btn btn-secondary btn-large">
                View History
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
