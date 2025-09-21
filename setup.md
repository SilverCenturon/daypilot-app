# Setup Instructions

## Prerequisites

Before running this AI Scheduler App, make sure you have the following installed:

1. **Node.js** (version 16 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`
   - This will also install npm (Node Package Manager)

## Installation Steps

1. **Navigate to the project directory**
   ```bash
   cd ai-scheduler-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The app will be available at: `http://localhost:5173`
   - Vite will automatically open your default browser

## Available Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build the app for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code issues

## Troubleshooting

### If you get "command not found" errors:
- Make sure Node.js is properly installed
- Restart your terminal/command prompt
- Try using `npx` prefix: `npx npm install`

### If you get permission errors:
- On Windows: Run PowerShell as Administrator
- On Mac/Linux: Use `sudo` if necessary

### If the app doesn't start:
- Check that all dependencies are installed: `npm list`
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

## Project Structure

The app is organized with:
- **Components**: Reusable UI components
- **Types**: TypeScript type definitions
- **Styles**: Tailwind CSS configuration
- **Configuration**: Vite, TypeScript, and ESLint configs

## Features Ready to Use

✅ **Calendar Views**: Monthly and weekly calendar
✅ **Task Management**: Add, edit, delete, and complete tasks
✅ **Event Management**: Create and manage events
✅ **Responsive Design**: Works on all screen sizes
✅ **Modern UI**: Clean, professional interface
✅ **Type Safety**: Full TypeScript support

## Next Steps

Once the app is running, you can:
1. Add events using the "Add Event" button
2. Switch between Calendar and Tasks views
3. Toggle between monthly and weekly calendar views
4. Manage your tasks with priority and category settings
5. Customize the styling by modifying Tailwind classes

Enjoy your new AI Scheduler App! 🎉
