import {
    AlertTriangle,
    BookOpen,
    CheckCircle,
    Droplets,
    HelpCircle,
    Info,
    Leaf,
    Shield,
    Sun,
    Zap
} from 'lucide-react';
import React, { useState } from 'react';
import './About.css';

const About = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About App', icon: Info },
    { id: 'tips', label: 'Growing Tips', icon: Leaf },
    { id: 'diseases', label: 'Common Diseases', icon: Shield },
    { id: 'help', label: 'Help & FAQ', icon: HelpCircle }
  ];

  const growingTips = [
    {
      category: 'Soil & Planting',
      icon: Leaf,
      tips: [
        'Use well-draining soil with pH 6.0-6.8',
        'Plant tomatoes 2-3 feet apart for good air circulation',
        'Add compost or organic matter before planting',
        'Ensure soil temperature is above 60°F before planting'
      ]
    },
    {
      category: 'Watering',
      icon: Droplets,
      tips: [
        'Water deeply but infrequently (1-2 inches per week)',
        'Water at the base, avoid wetting the leaves',
        'Water early in the morning to allow leaves to dry',
        'Use mulch to retain moisture and prevent soil splash'
      ]
    },
    {
      category: 'Sunlight',
      icon: Sun,
      tips: [
        'Provide 6-8 hours of direct sunlight daily',
        'Morning sun is ideal for disease prevention',
        'Use shade cloth in extremely hot climates',
        'Rotate plants to ensure even sun exposure'
      ]
    },
    {
      category: 'Fertilization',
      icon: Zap,
      tips: [
        'Use balanced fertilizer (10-10-10) at planting',
        'Side-dress with nitrogen when first fruits appear',
        'Avoid over-fertilizing which can cause problems',
        'Test soil annually to determine nutrient needs'
      ]
    }
  ];

  const commonDiseases = [
    {
      name: 'Early Blight',
      symptoms: 'Dark spots on lower leaves, yellowing, defoliation',
      prevention: 'Proper spacing, avoid overhead watering, crop rotation',
      treatment: 'Remove affected leaves, apply fungicide, improve air circulation'
    },
    {
      name: 'Late Blight',
      symptoms: 'Water-soaked spots, white mold, rapid plant death',
      prevention: 'Avoid wet conditions, proper spacing, resistant varieties',
      treatment: 'Remove infected plants, apply copper fungicide'
    },
    {
      name: 'Septoria Leaf Spot',
      symptoms: 'Small dark spots with yellow halos on leaves',
      prevention: 'Mulch around plants, avoid overhead watering',
      treatment: 'Remove affected leaves, apply fungicide'
    },
    {
      name: 'Bacterial Spot',
      symptoms: 'Small dark spots on leaves and fruit',
      prevention: 'Use disease-free seeds, avoid overhead watering',
      treatment: 'Remove affected parts, apply copper fungicide'
    }
  ];

  const faqItems = [
    {
      question: 'How accurate is the disease detection?',
      answer: 'Our AI model achieves 85-90% accuracy on common tomato diseases. For best results, upload clear, well-lit images of affected leaves.'
    },
    {
      question: 'What image formats are supported?',
      answer: 'We support JPG, PNG, GIF, BMP, and WebP formats. Images should be under 10MB in size.'
    },
    {
      question: 'How do I take good photos for detection?',
      answer: 'Use good lighting, capture the entire leaf clearly, ensure the image is in focus, and include any visible disease symptoms.'
    },
    {
      question: 'Are the fertilizer recommendations safe?',
      answer: 'Yes, all recommendations are based on agricultural best practices. However, always follow manufacturer instructions and consult local experts.'
    },
    {
      question: 'Can I use this app for other plants?',
      answer: 'Currently, our app is specifically trained for tomato diseases. We may expand to other crops in future updates.'
    },
    {
      question: 'How often should I check my plants?',
      answer: 'Inspect your tomato plants weekly during the growing season. Early detection is key to preventing disease spread.'
    }
  ];

  const renderAboutContent = () => (
    <div className="about-content">
      <div className="app-intro">
        <h2>About Tomato Disease Detection</h2>
        <p>
          Our AI-powered application helps you identify tomato diseases quickly and accurately. 
          Using advanced machine learning algorithms, we can detect common tomato diseases 
          and provide personalized fertilizer recommendations to keep your plants healthy.
        </p>
      </div>

      <div className="features-overview">
        <h3>Key Features</h3>
        <div className="features-grid">
          <div className="feature-item">
            <Shield size={32} />
            <h4>Disease Detection</h4>
            <p>Identify common tomato diseases with high accuracy</p>
          </div>
          <div className="feature-item">
            <Zap size={32} />
            <h4>Fertilizer Recommendations</h4>
            <p>Get personalized fertilizer suggestions based on detected diseases</p>
          </div>
          <div className="feature-item">
            <BookOpen size={32} />
            <h4>Growing Tips</h4>
            <p>Access expert advice for healthy tomato cultivation</p>
          </div>
          <div className="feature-item">
            <Leaf size={32} />
            <h4>History Tracking</h4>
            <p>Keep track of your plant health over time</p>
          </div>
        </div>
      </div>

      <div className="technology-info">
        <h3>Technology</h3>
        <p>
          Our app uses state-of-the-art computer vision and machine learning models 
          trained on thousands of tomato disease images. The system continuously 
          improves through user feedback and new data.
        </p>
      </div>
    </div>
  );

  const renderTipsContent = () => (
    <div className="tips-content">
      <h2>Healthy Tomato Growing Tips</h2>
      <p className="tips-intro">
        Follow these expert tips to grow healthy, disease-resistant tomato plants.
      </p>
      
      <div className="tips-sections">
        {growingTips.map((section, index) => {
          const Icon = section.icon;
          return (
            <div key={index} className="tip-section">
              <div className="tip-section-header">
                <Icon size={24} />
                <h3>{section.category}</h3>
              </div>
              <ul className="tip-list">
                {section.tips.map((tip, tipIndex) => (
                  <li key={tipIndex} className="tip-item">
                    <CheckCircle size={16} />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderDiseasesContent = () => (
    <div className="diseases-content">
      <h2>Common Tomato Diseases</h2>
      <p className="diseases-intro">
        Learn about the most common tomato diseases and how to prevent them.
      </p>
      
      <div className="diseases-grid">
        {commonDiseases.map((disease, index) => (
          <div key={index} className="disease-card">
            <div className="disease-header">
              <AlertTriangle size={24} />
              <h3>{disease.name}</h3>
            </div>
            <div className="disease-content">
              <div className="disease-section">
                <h4>Symptoms:</h4>
                <p>{disease.symptoms}</p>
              </div>
              <div className="disease-section">
                <h4>Prevention:</h4>
                <p>{disease.prevention}</p>
              </div>
              <div className="disease-section">
                <h4>Treatment:</h4>
                <p>{disease.treatment}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHelpContent = () => (
    <div className="help-content">
      <h2>Help & Frequently Asked Questions</h2>
      <p className="help-intro">
        Find answers to common questions about using our app.
      </p>
      
      <div className="faq-section">
        {faqItems.map((item, index) => (
          <div key={index} className="faq-item">
            <h3 className="faq-question">{item.question}</h3>
            <p className="faq-answer">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return renderAboutContent();
      case 'tips':
        return renderTipsContent();
      case 'diseases':
        return renderDiseasesContent();
      case 'help':
        return renderHelpContent();
      default:
        return renderAboutContent();
    }
  };

  return (
    <div className="about-page">
      <div className="container">
        <div className="about-header">
          <h1 className="page-title">
            <Info size={32} />
            About & Help
          </h1>
          <p className="page-subtitle">
            Learn about our app and get expert tips for healthy tomato cultivation
          </p>
        </div>

        <div className="about-content-wrapper">
          <div className="about-tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="tab-content">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
