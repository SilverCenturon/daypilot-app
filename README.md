# DayPilot

A modern, AI-powered scheduler application built with React, TypeScript, and Tailwind CSS. This app provides a clean and intuitive interface for managing events and tasks with calendar views and task management capabilities.

## Features

### 📅 Calendar Management
- **Monthly View**: Full month calendar with event display
- **Weekly View**: Detailed week view with time slots
- **Event Display**: Color-coded events by category and priority
- **Navigation**: Easy month/week navigation with "Today" shortcuts

### ✅ Task Management
- **Task List**: Organized pending and completed tasks
- **Priority Levels**: High, Medium, Low priority with color coding
- **Categories**: Work, Personal, Urgent, and Other categories
- **Due Dates**: Optional due dates with visual indicators
- **Completion Tracking**: Mark tasks as complete/incomplete

### 🎨 Modern UI/UX
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Clean Interface**: Modern design with Tailwind CSS
- **Color Coding**: Intuitive color system for priorities and categories
- **Interactive Elements**: Hover effects and smooth transitions

### 🔧 Technical Features
- **TypeScript**: Full type safety and better development experience
- **Modular Architecture**: Clean, reusable components
- **State Management**: Local state with React hooks
- **Date Handling**: Robust date manipulation with date-fns
- **Icons**: Beautiful icons with Lucide React

## Project Structure

```
daypilot-app/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard component
│   │   ├── CalendarView.tsx       # Calendar with month/week views
│   │   ├── TaskList.tsx          # Task management component
│   │   └── AddEventModal.tsx     # Modal for adding events
│   ├── types/
│   │   └── index.d.ts            # TypeScript type definitions
│   ├── App.tsx                   # Main app component
│   └── main.tsx                  # Application entry point
├── public/
│   └── index.html                # HTML template
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Dependencies and scripts
├── vite.config.ts                # Vite configuration
└── README.md                     # This file
```

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory**
   ```bash
   cd daypilot-app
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
   Navigate to `http://localhost:5173` to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### Adding Events
1. Click the "Add Event" button in the header
2. Fill in the event details (title, description, dates, times)
3. Select category and priority
4. Click "Add Event" to save

### Managing Tasks
1. Switch to the "Tasks" tab
2. Click "Add Task" to create new tasks
3. Mark tasks as complete by clicking the checkbox
4. Delete tasks using the trash icon

### Calendar Navigation
- Use the arrow buttons to navigate between months/weeks
- Click "Today" or "This Week" to jump to current date
- Switch between Month and Week views using the toggle

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **date-fns** - Date manipulation
- **Lucide React** - Icon library

## License

This project is open source and available under the MIT License.