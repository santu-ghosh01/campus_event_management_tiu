import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Ticket,
  ChevronLeft,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';

export default function EventDetails() {
  const { events, registerForEvent } = useEvents();
  const { currentUser } = useAuth();
  const { id } = useParams();

  const event = events.find((e) => e.id === id);
  const [isRegistering, setIsRegistering] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    studentId: currentUser?.studentId || '',
    department: currentUser?.department || '',
  });
  const [error, setError] = useState('');

  if (!event) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold text-gray-900">Event Not Found</h2>
        <Link to="/events" className="btn-primary mt-4">
          Back to Events
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsRegistering(true);
    try {
      registerForEvent(id, formData);
      setRegistrationSuccess(true);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsRegistering(false);
    }
  };

  const categoryColors = {
    Technology: 'bg-blue-100 text-blue-700 border-blue-200',
    Cultural: 'bg-purple-100 text-purple-700 border-purple-200',
    Workshop: 'bg-green-100 text-green-700 border-green-200',
    Sports: 'bg-orange-100 text-orange-700 border-orange-200',
    Career: 'bg-pink-100 text-pink-700 border-pink-200',
  };

  if (registrationSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="card p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Ticket className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Registration Successful!
          </h2>
          <p className="text-gray-600 mb-6">
            You have successfully registered for <strong>{event.title}</strong>.
          </p>
          <div className="flex gap-3 justify-center">
            <Link to="/events" className="btn-outline">
              Browse More Events
            </Link>
            <Link to="/student/dashboard" className="btn-primary">
              My Registrations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <nav className="mb-6">
        <Link
          to="/events"
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
        >
          <ChevronLeft className="w-4 h-4" /> Back to Events
        </Link>
      </nav>
    

      <article className="card overflow-hidden">
        <div className="h-64 overflow-hidden">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2 mb-3">
            <span className={`badge border ${categoryColors[event.category] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>
              {event.category}
            </span>
            <span className="text-xs font-medium text-gray-500">
              {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.title}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Date</p>
                <p className="text-sm text-gray-600">{event.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Time</p>
                <p className="text-sm text-gray-600">{event.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Venue</p>
                <p className="text-sm text-gray-600">{event.venue}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Organizer</p>
                <p className="text-sm text-gray-600">{event.organizer}</p>
              </div>
            </div>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">{event.description}</p>
          </div>
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Event Details</h3>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <Ticket className="w-4 h-4 text-gray-400" />
              <span>Capacity: {event.capacity} participants</span>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100 mb-6">
            <h3 className="text-sm font-bold text-blue-900 mb-2">
              Register for this Event
            </h3>
            {!currentUser ? (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-sm text-blue-700">Sign in to reserve your spot.</p>
                <Link to="/login" state={{ from: `/events/${id}` }} className="btn-primary text-center">
                  Login to Register
                </Link>
              </div>
            ) : (
            <p className="text-sm text-blue-700 mb-4">
              Fill in your details to reserve your spot.
            </p>
            )}
            {currentUser && (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="input-field"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Student ID
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    required
                  />
                </div>
              </div>
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
                  {error}
                </div>
              )}
              <button
                type="submit"
                disabled={isRegistering}
                className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isRegistering ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Registering...
                  </>
                ) : (
                  'Register Now'
                )}
              </button>
            </form>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}