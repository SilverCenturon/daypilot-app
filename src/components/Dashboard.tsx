import React, { useState } from 'react';
import { Calendar, Plus, List } from 'lucide-react';
import CalendarView from './CalendarView';
import TaskList from './TaskList';
import AddEventModal from './AddEventModal';
import { Event, Task, CalendarView as ViewType } from '../types';

interface DashboardProps {
  events: Event[];
  tasks: Task[];
  onAddEvent: (event: Omit<Event, 'id'>) => void;
  onUpdateEvent: (id: string, updates: Partial<Event>) => void;
  onDeleteEvent: (id: string) => void;
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  events,
  tasks,
  onAddEvent,
  onUpdateEvent,
  onDeleteEvent,
  onAddTask,
  onUpdateTask,
  onDeleteTask
}) => {
  const [activeView, setActiveView] = useState<'calendar' | 'tasks'>('calendar');
  const [calendarView, setCalendarView] = useState<ViewType>('month');
  const [showAddEventModal, setShowAddEventModal] = useState(false);

  const today = new Date();
  const upcomingEvents = events
    .filter(event => event.startTime >= today)
    .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())
    .slice(0, 3);

  const pendingTasks = tasks.filter(task => !task.completed).length;
  const completedTasks = tasks.filter(task => task.completed).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-8xl font-bold text-yellow-400 tracking-tight bg-purple-600 px-8 py-4 rounded-lg border-8 border-green-500 shadow-2xl animate-pulse">DayPilot</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowAddEventModal(true)}
                className="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Event</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveView('calendar')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeView === 'calendar'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Calendar className="h-4 w-4 inline mr-2" />
              Calendar
            </button>
            <button
              onClick={() => setActiveView('tasks')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeView === 'tasks'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <List className="h-4 w-4 inline mr-2" />
              Tasks
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === 'calendar' ? (
          <div className="space-y-6">
            {/* Calendar View Toggle */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Calendar</h2>
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setCalendarView('week')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    calendarView === 'week'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => setCalendarView('month')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    calendarView === 'month'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Month
                </button>
              </div>
            </div>

            <CalendarView
              view={calendarView}
              events={events}
              onUpdateEvent={onUpdateEvent}
              onDeleteEvent={onDeleteEvent}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">Tasks</h2>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span>{pendingTasks} pending</span>
                <span>•</span>
                <span>{completedTasks} completed</span>
              </div>
            </div>

            <TaskList
              tasks={tasks}
              onAddTask={onAddTask}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
            />
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Upcoming Events</h3>
            <div className="space-y-2">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map(event => (
                  <div key={event.id} className="text-sm">
                    <div className="font-medium text-gray-900">{event.title}</div>
                    <div className="text-gray-500">
                      {event.startTime.toLocaleDateString()} at {event.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No upcoming events</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Task Progress</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Completed</span>
                <span className="font-medium">{completedTasks}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Pending</span>
                <span className="font-medium">{pendingTasks}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{
                    width: tasks.length > 0 ? `${(completedTasks / tasks.length) * 100}%` : '0%'
                  }}
                ></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Quick Actions</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowAddEventModal(true)}
                className="w-full text-left text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                + Add new event
              </button>
              <button
                onClick={() => setActiveView('tasks')}
                className="w-full text-left text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                + Add new task
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Add Event Modal */}
      {showAddEventModal && (
        <AddEventModal
          onClose={() => setShowAddEventModal(false)}
          onAddEvent={onAddEvent}
        />
      )}
    </div>
  );
};

export default Dashboard;