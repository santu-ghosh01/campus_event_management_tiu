import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialEvents, initialRegistrations } from '../data';

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    try {
      const saved = localStorage.getItem('campus_events');
      return saved ? JSON.parse(saved) : initialEvents;
    } catch {
      return initialEvents;
    }
  });

  const [registrations, setRegistrations] = useState(() => {
    try {
      const saved = localStorage.getItem('campus_registrations');
      return saved ? JSON.parse(saved) : initialRegistrations;
    } catch {
      return initialRegistrations;
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('campus_current_user');
      return saved ? JSON.parse(saved) : { name: 'Alex Morgan', studentId: 'CS2026019', email: 'alex.morgan@campus.edu', department: 'Computer Science' };
    } catch {
      return { name: 'Alex Morgan', studentId: 'CS2026019', email: 'alex.morgan@campus.edu', department: 'Computer Science' };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('campus_events', JSON.stringify(events));
    } catch {}
  }, [events]);

  useEffect(() => {
    try {
      localStorage.setItem('campus_registrations', JSON.stringify(registrations));
    } catch {}
  }, [registrations]);

  useEffect(() => {
    try {
      localStorage.setItem('campus_current_user', JSON.stringify(currentUser));
    } catch {}
  }, [currentUser]);

  // Event actions
  const addEvent = (eventData) => {
    const newEvent = {
      ...eventData,
      id: Date.now().toString(),
      capacity: Number(eventData.capacity) || 100
    };
    setEvents((prev) => [newEvent, ...prev]);
    return newEvent;
  };

  const updateEvent = (id, eventData) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, ...eventData, capacity: Number(eventData.capacity) || ev.capacity } : ev))
    );
  };

  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    // also remove registrations for this event
    setRegistrations((prev) => prev.filter((reg) => reg.eventId !== id));
  };

  // Registration actions
  const registerForEvent = (eventId, studentData) => {
    const event = events.find((e) => e.id === eventId);
    if (!event) throw new Error('Event not found');

    const confirmedRegistrations = registrations.filter(
      (r) => r.eventId === eventId && r.status === 'Confirmed'
    );
    if (confirmedRegistrations.length >= event.capacity) {
      throw new Error('This event has reached its capacity.');
    }

    // check if already registered with this student ID or email
    const existing = registrations.find(
      (r) => r.eventId === eventId && (r.studentId === studentData.studentId || r.email === studentData.email) && r.status === 'Confirmed'
    );
    if (existing) {
      throw new Error('You are already registered for this event!');
    }

    const newReg = {
      id: 'reg-' + Date.now(),
      eventId,
      eventTitle: event.title,
      name: studentData.name,
      email: studentData.email,
      department: studentData.department,
      studentId: studentData.studentId,
      registeredAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      status: 'Confirmed'
    };

    setRegistrations((prev) => [newReg, ...prev]);
    return newReg;
  };

  const cancelRegistration = (regId) => {
    setRegistrations((prev) =>
      prev.map((reg) => (reg.id === regId ? { ...reg, status: 'Cancelled' } : reg))
    );
  };

  return (
    <EventContext.Provider
      value={{
        events,
        registrations,
        currentUser,
        setCurrentUser,
        addEvent,
        updateEvent,
        deleteEvent,
        registerForEvent,
        cancelRegistration
      }}
    >
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);
