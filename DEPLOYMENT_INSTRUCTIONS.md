# Deployment Instructions

This document provides step-by-step instructions to deploy your Food Recognition AI application to Vercel.

## Prerequisites

1. A Vercel account (sign up at [vercel.com](https://vercel.com))
2. Node.js installed on your computer
3. Google Gemini API key

## Method 1: Deploy Using Vercel CLI (Recommended)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```

### Step 3: Initialize Git Repository (if not already done)
```bash
git init
git add .
git commit -m "Initial commit"
```

### Step 4: Deploy to Vercel
From the root directory of your project:
```bash
vercel
```

### Step 5: Configure Project Settings
When prompted by the Vercel CLI:
- Set up and deploy? Yes
- Which scope? Select your personal account or team
- Link to existing project? No (create a new project)
- What's your project's name? food-recognition-ai
- In which directory is your code located? ./
- Want to override the settings? No

### Step 6: Set Environment Variables
After the initial deployment, set your environment variables:
```bash
vercel env add GEMINI_API_KEY
```
Enter your Google Gemini API key when prompted.

Also add:
```bash
vercel env add NODE_ENV
```
Enter `production` when prompted.

### Step 7: Deploy to Production
```bash
vercel --prod
```

## Method 2: Deploy Using GitHub Integration

### Step 1: Create a GitHub Repository
1. Go to [github.com](https://github.com) and create a new repository
2. Name it something like "food-recognition-ai"

### Step 2: Push Your Code to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/food-recognition-ai.git
git push -u origin main
```

### Step 3: Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - Framework Preset: Other
   - Root Directory: ./
   - Build Command: Leave empty (Vercel will auto-detect)
   - Output Directory: Leave empty (Vercel will auto-detect)

### Step 4: Add Environment Variables
In your Vercel project dashboard:
1. Go to Settings → Environment Variables
2. Add the following variables:
   - Name: `GEMINI_API_KEY`, Value: [your actual API key]
   - Name: `NODE_ENV`, Value: `production`

### Step 5: Redeploy
1. Go to the Deployments tab
2. Click "Redeploy" to apply the environment variables

## Verifying Your Deployment

After deployment, you can test your API endpoints:
- Health check: `GET /api/health`
- Image analysis: `POST /api/analyze`

## Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Ensure `GEMINI_API_KEY` is correctly set in Vercel environment variables
   - Check that your API key has the necessary permissions

2. **Model Not Found Errors**
   - The application now tries multiple models automatically
   - Check Vercel function logs for detailed error messages

3. **CORS Issues**
   - The backend is configured to allow all origins (*)
   - Should work correctly with Vercel deployments

4. **File Upload Problems**
   - Vercel has a 4.5MB limit for serverless functions
   - Ensure uploaded images are under this limit

### Checking Logs

To check your deployment logs:
1. Go to your Vercel dashboard
2. Select your project
3. Go to the "Logs" tab
4. Check for any error messages

## Updating Your Deployment

To update your deployment after making changes:
1. Commit your changes: `git add . && git commit -m "Update"`
2. Push to GitHub: `git push`
3. Vercel will automatically deploy the new version
4. Or run `vercel --prod` to deploy manually

## Support

If you encounter persistent issues:
1. Check the Vercel function logs for detailed error messages
2. Verify all environment variables are set correctly
3. Ensure your Google Gemini API key is valid and has quota