import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Upload as UploadIcon, Image, X, Loader } from 'lucide-react';
import { uploadImage } from '../services/api';
import './Upload.css';

const Upload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [soilType, setSoilType] = useState('');
  const [growthStage, setGrowthStage] = useState('');
  const navigate = useNavigate();

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast.error('Please select a valid image file');
        return;
      }
      
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      
      setSelectedFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp', '.webp']
    },
    multiple: false
  });

  const removeFile = () => {
    setSelectedFile(null);
    setPreview(null);
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      toast.error('Please select an image first');
      return;
    }

    if (!soilType) {
      toast.error('Please select a soil type');
      return;
    }

    if (!growthStage) {
      toast.error('Please select a growth stage');
      return;
    }

    setIsUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('soilType', soilType);
      formData.append('growthStage', growthStage);
      
      const response = await uploadImage(formData);
      
      if (response.success) {
        toast.success('Image uploaded successfully!');
        // Navigate to result page with the response data
        navigate('/result', { 
          state: { 
            detectionResult: response.data,
            imagePreview: preview 
          } 
        });
      } else {
        toast.error(response.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="container">
        <div className="upload-header">
          <h1 className="page-title">Upload Tomato Leaf Image</h1>
          <p className="page-subtitle">
            Upload a clear photo of your tomato leaf for disease detection
          </p>
        </div>

        <div className="upload-content">
          {!selectedFile ? (
            <div
              {...getRootProps()}
              className={`dropzone ${isDragActive ? 'active' : ''}`}
            >
              <input {...getInputProps()} />
              <div className="dropzone-content">
                <UploadIcon size={48} className="dropzone-icon" />
                <h3 className="dropzone-title">
                  {isDragActive ? 'Drop the image here' : 'Drag & drop your image here'}
                </h3>
                <p className="dropzone-subtitle">
                  or click to browse files
                </p>
                <div className="dropzone-formats">
                  <span>Supported formats: JPG, PNG, GIF, BMP, WebP</span>
                  <span>Max size: 10MB</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="preview-section">
              <div className="preview-header">
                <h3>Image Preview</h3>
                <button 
                  className="remove-btn"
                  onClick={removeFile}
                  disabled={isUploading}
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="image-preview">
                <img src={preview} alt="Preview" />
              </div>
              
              <div className="file-info">
                <div className="file-details">
                  <Image size={20} />
                  <span>{selectedFile.name}</span>
                </div>
                <div className="file-size">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>

              <div className="form-fields">
                <div className="form-group">
                  <label htmlFor="soilType" className="form-label">
                    Soil Type *
                  </label>
                  <select
                    id="soilType"
                    value={soilType}
                    onChange={(e) => setSoilType(e.target.value)}
                    className="form-select"
                    disabled={isUploading}
                  >
                    <option value="">Select soil type</option>
                    <option value="clay">Clay</option>
                    <option value="sandy">Sandy</option>
                    <option value="loamy">Loamy</option>
                    <option value="silty">Silty</option>
                    <option value="chalky">Chalky</option>
                    <option value="peat">Peat</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="growthStage" className="form-label">
                    Growth Stage *
                  </label>
                  <select
                    id="growthStage"
                    value={growthStage}
                    onChange={(e) => setGrowthStage(e.target.value)}
                    className="form-select"
                    disabled={isUploading}
                  >
                    <option value="">Select growth stage</option>
                    <option value="seedling">Seedling (0-3 weeks)</option>
                    <option value="vegetative">Vegetative (3-8 weeks)</option>
                    <option value="flowering">Flowering (8-12 weeks)</option>
                    <option value="fruiting">Fruiting (12+ weeks)</option>
                    <option value="mature">Mature</option>
                  </select>
                </div>
              </div>
              
              <div className="upload-actions">
                <button
                  className="btn btn-primary btn-large"
                  onClick={handleSubmit}
                  disabled={isUploading}
                >
                  {isUploading ? (
                    <>
                      <Loader className="loading-spinner" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <UploadIcon size={20} />
                      Analyze Disease
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="upload-tips">
          <h3>Tips for Best Results</h3>
          <ul className="tips-list">
            <li>Use good lighting and avoid shadows</li>
            <li>Capture the entire leaf clearly</li>
            <li>Ensure the image is in focus</li>
            <li>Include any visible disease symptoms</li>
            <li>Take photos from different angles if needed</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Upload;
