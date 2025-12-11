# Food Recognition AI Application

This application uses Google Gemini AI to analyze food images and provide recipes, ingredients, and cooking instructions.

## Setup Instructions

### Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the `backend` directory with your Google Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   PORT=3001
   ```

4. Start the backend server:
   ```
   npm start
   ```
   
   Or for development:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the `frontend` directory (optional):
   ```
   VITE_API_URL=http://localhost:3001
   ```

4. Start the frontend development server:
   ```
   npm run dev
   ```

5. Build for production:
   ```
   npm run build
   ```

## Troubleshooting Image Upload Issues

If you're experiencing a 500 error when uploading images, check the following:

1. **API Key Configuration**: Ensure your `GEMINI_API_KEY` is correctly set in the backend `.env` file.

2. **Backend Server Running**: Make sure the backend server is running on port 3001.

3. **CORS Issues**: The application is configured to allow all origins, but if you're deploying to a different domain, you may need to adjust the CORS settings in `server.js`.

4. **File Size Limits**: The application accepts images up to 10MB. Larger files will be rejected.

5. **Supported Formats**: Only JPEG, PNG, WebP, and GIF images are supported.

6. **Network Connectivity**: Ensure you have internet connectivity to reach the Google Gemini API.

## Common Error Solutions

### 500 Internal Server Error
- Check backend console logs for detailed error messages
- Verify the Google Gemini API key is valid and properly configured
- Ensure the backend server is running and accessible

### CORS Errors
- Make sure the backend server is running
- Check that the `VITE_API_URL` in frontend `.env` matches your backend URL

### File Upload Issues
- Verify the image file is not corrupted
- Check that the file size is under 10MB
- Confirm the file format is supported (JPEG, PNG, WebP, GIF)

## Deployment

### Local Development
1. Start the backend server: `cd backend && npm start`
2. Start the frontend: `cd frontend && npm run dev`
3. Access the application at http://localhost:5173

### Production Deployment
1. Build the frontend: `cd frontend && npm run build`
2. Deploy the `dist` folder to your web hosting
3. Deploy the backend to a Node.js hosting service (Vercel, Heroku, etc.)
4. Set environment variables on your hosting platform

## API Endpoints

- `POST /api/analyze` - Analyze a food image
- `GET /api/health` - Health check endpoint

## Dependencies

### Backend
- express: Web framework
- cors: Cross-origin resource sharing
- multer: File upload handling
- @google/generative-ai: Google Gemini AI integration
- dotenv: Environment variable management

### Frontend
- react: UI library
- axios: HTTP client
- vite: Build tool