import {
  Calendar,
  Users,
  Ticket,
  MapPin,
  Clock,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { CATEGORIES } from '../data';

export default function Home() {
  const { events } = useEvents();

  const upcomingEvents = events
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const stats = [
    { label: 'Total Events', value: events.length, icon: Calendar },
    { label: 'Categories', value: CATEGORIES.length - 1, icon: Users },
    { label: 'Open Registrations', value: 120, icon: Ticket },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-2xl bg-blue-900 p-8 md:p-12 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540567075252-3e7e72d5505a?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Discover &amp; Register for Campus Events
          </h1>
          <p className="text-blue-100 text-lg mb-8 max-w-xl">
            Join hackathons, cultural fests, workshops, sports tournaments, and career fairs happening across campus.
          </p>
          <Link
            to="/events"
            className="btn-primary flex items-center gap-2 inline-block"
          >
            Browse All Events <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="card p-6 flex items-center gap-4"
          >
            <div className="p-3 rounded-lg bg-blue-100 text-blue-600">
              <stat.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Featured Events */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Featured Events</h2>
          <Link
            to="/events"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            View all <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}

function EventCard({ event }) {
  const categoryColors = {
    Technology: 'bg-blue-100 text-blue-700',
    Cultural: 'bg-purple-100 text-purple-700',
    Workshop: 'bg-green-100 text-green-700',
    Sports: 'bg-orange-100 text-orange-700',
    Career: 'bg-pink-100 text-pink-700',
  };

  return (
    <Link to={`/events/${event.id}`} className="card group">
      <div className="h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`badge ${categoryColors[event.category] || 'bg-gray-100 text-gray-700'}`}>
            {event.category}
          </span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
          {event.title}
        </h3>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{event.time}</span>
          </div>
        </div>
        <p className="text-sm text-gray-600 line-clamp-2 mb-4">{event.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-900">{event.organizer}</span>
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
            Register Now
          </span>
        </div>
      </div>
    </Link>
  );
}
