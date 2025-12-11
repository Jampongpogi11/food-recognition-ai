# Vercel Deployment Guide

This guide explains how to deploy the Food Recognition AI application to Vercel.

## Prerequisites

1. A Vercel account (free at [vercel.com](https://vercel.com))
2. The Google Gemini API key
3. This project repository

## Deployment Steps

### 1. Prepare Your Repository

Make sure your project structure looks like this:
```
project-root/
├── backend/
│   ├── server.js
│   ├── api/
│   │   └── index.js
│   ├── package.json
│   ├── vercel.json
│   └── .env.local (for local development)
└── frontend/
    ├── src/
    ├── package.json
    ├── vite.config.js
    ├── .env.local (for local development)
    └── .env.production (for production)
```

### 2. Deploy to Vercel

#### Option A: Using Vercel CLI (Recommended)

1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```

2. Login to your Vercel account:
   ```bash
   vercel login
   ```

3. Deploy the project:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Set the project root to the current directory
   - Set the output directory to `frontend/dist` (if you build the frontend separately)
   - For a full-stack app, you might want to deploy frontend and backend separately

#### Option B: Using GitHub Integration

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Configure the project:
   - Framework Preset: Other
   - Root Directory: ./ (root of the project)
   - Output Directory: Leave empty for automatic detection
6. Add environment variables (see below)
7. Click "Deploy"

### 3. Environment Variables

You need to set the following environment variables in your Vercel project settings:

#### Backend Environment Variables
- `GEMINI_API_KEY`: Your Google Gemini API key
- `NODE_ENV`: production

To set environment variables:
1. Go to your Vercel project dashboard
2. Click "Settings"
3. Click "Environment Variables"
4. Add the variables listed above

### 4. Important Notes

#### File Upload Limitations
Vercel has a 4.5MB limit for serverless functions. Our application uses multer with memory storage which works within this limit for most images.

#### API Endpoint
After deployment, your API will be available at:
- `/api/analyze` - For food image analysis
- `/api/health` - Health check endpoint

#### CORS Configuration
The backend is configured to allow all origins (`*`), which works for Vercel deployments.

### 5. Troubleshooting Common Issues

#### 500 Errors
- Check that `GEMINI_API_KEY` is properly set in Vercel environment variables
- Check the Vercel function logs for detailed error messages
- Ensure your API key has the necessary permissions

#### CORS Errors
- Make sure the frontend and backend are deployed to the same domain or subdomain
- Check that the CORS configuration in `server.js` is correct

#### File Upload Failures
- Verify that the image file size is under 4.5MB
- Confirm the file format is supported (JPEG, PNG, WebP, GIF)
- Check that the `Content-Type` header is set correctly

### 6. Local Development vs Production

#### Local Development
- Backend runs on `http://localhost:3001`
- Frontend runs on `http://localhost:5173`
- Uses `.env.local` files for configuration

#### Production (Vercel)
- Backend and frontend are served from the same domain
- Uses relative paths for API calls
- Environment variables are set in Vercel dashboard

### 7. Redeployment

To redeploy after making changes:
1. Commit and push your changes to GitHub
2. Vercel will automatically deploy the new version
3. Or run `vercel --prod` to deploy manually

## Support

If you encounter issues:
1. Check the Vercel function logs
2. Verify all environment variables are set correctly
3. Ensure your Google Gemini API key is valid and has quota