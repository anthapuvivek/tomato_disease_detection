# Tomato Disease Detection - Frontend

A React.js frontend application for AI-powered tomato disease detection with fertilizer recommendations.

## Features

- **Home Page**: Welcome message and app description with navigation
- **Image Upload**: Drag & drop support with file preview and validation
- **Disease Detection**: AI-powered disease identification with confidence scores
- **Fertilizer Recommendations**: Personalized fertilizer suggestions based on detected diseases
- **History Tracking**: View and manage previous detection results
- **About/Help**: Comprehensive growing tips and disease information
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Tomato-inspired color scheme with clean, intuitive interface

## Technology Stack

- **React 18**: Modern React with hooks
- **React Router**: Client-side routing
- **Axios**: HTTP client for API requests
- **React Dropzone**: Drag & drop file upload
- **React Toastify**: Toast notifications
- **Lucide React**: Modern icon library
- **CSS3**: Custom styling with CSS variables

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on port 5000

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the app

### Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── Navbar.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── Upload.js
│   │   ├── Upload.css
│   │   ├── Result.js
│   │   ├── Result.css
│   │   ├── History.js
│   │   ├── History.css
│   │   ├── About.js
│   │   └── About.css
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## API Integration

The frontend integrates with the following backend endpoints:

- `POST /api/upload` - Upload image for disease detection
- `GET /api/recommendations/:disease` - Get fertilizer recommendations
- `GET /api/history` - Get user detection history
- `POST /api/history` - Save detection result
- `DELETE /api/history/:id` - Delete history item

## Features Overview

### Home Page
- Welcome message and app description
- Feature highlights with icons
- Call-to-action buttons
- Responsive hero section

### Upload Page
- Drag & drop file upload
- Image preview before submission
- File validation (type, size)
- Loading states during processing
- Tips for best results

### Result Page
- Disease name and confidence score
- Visual confidence indicator
- Image preview with disease highlighting
- Fertilizer recommendations with details
- Download report functionality
- Save to history option

### History Page
- List of previous detections
- Statistics overview
- View, download, and delete options
- Responsive grid layout

### About Page
- App information and features
- Growing tips organized by category
- Common diseases with symptoms and treatments
- FAQ section
- Tabbed interface for easy navigation

## Styling

The app uses a tomato-inspired color scheme:

- **Primary Green**: #2d5016 (main brand color)
- **Secondary Green**: #4a7c59
- **Light Green**: #7fb069
- **Accent Red**: #d63031 (for alerts)
- **Accent Yellow**: #fdcb6e (for highlights)
- **Neutral Gray**: #6c757d (for text)

## Responsive Design

The app is fully responsive with:

- Mobile-first approach
- Flexible grid layouts
- Touch-friendly interface
- Optimized navigation for mobile
- Adaptive typography and spacing

## Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

### Code Structure

- **Components**: Reusable UI components
- **Pages**: Route-level components
- **Services**: API integration layer
- **Styles**: Component-specific CSS files
- **Assets**: Images, icons, and static files

## Deployment

1. Build the production version:
   ```bash
   npm run build
   ```

2. Deploy the `build` folder to your hosting service

3. Ensure the backend API is accessible from your frontend domain

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
