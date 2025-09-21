import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import { Event, Task } from './types';

function App() {
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      title: 'Team Meeting',
      description: 'Weekly team standup',
      startTime: new Date(2024, 0, 15, 10, 0),
      endTime: new Date(2024, 0, 15, 11, 0),
      category: 'meeting',
      priority: 'high'
    },
    {
      id: '2',
      title: 'Project Review',
      description: 'Review Q1 deliverables',
      startTime: new Date(2024, 0, 16, 14, 0),
      endTime: new Date(2024, 0, 16, 15, 30),
      category: 'work',
      priority: 'medium'
    }
  ]);

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      title: 'Complete project proposal',
      description: 'Draft and review the Q2 project proposal',
      dueDate: new Date(2024, 0, 20),
      priority: 'high',
      completed: false,
      category: 'work'
    },
    {
      id: '2',
      title: 'Grocery shopping',
      description: 'Buy ingredients for weekend cooking',
      dueDate: new Date(2024, 0, 18),
      priority: 'low',
      completed: false,
      category: 'personal'
    },
    {
      id: '3',
      title: 'Update documentation',
      description: 'Update API documentation for new features',
      dueDate: new Date(2024, 0, 17),
      priority: 'medium',
      completed: true,
      category: 'work'
    }
  ]);

  const addEvent = (event: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString()
    };
    setEvents(prev => [...prev, newEvent]);
  };

  const updateEvent = (id: string, updates: Partial<Event>) => {
    setEvents(prev => prev.map(event => 
      event.id === id ? { ...event, ...updates } : event
    ));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(event => event.id !== id));
  };

  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString()
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Dashboard
        events={events}
        tasks={tasks}
        onAddEvent={addEvent}
        onUpdateEvent={updateEvent}
        onDeleteEvent={deleteEvent}
        onAddTask={addTask}
        onUpdateTask={updateTask}
        onDeleteTask={deleteTask}
      />
    </div>
  );
}

export default App;