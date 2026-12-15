import {
  Search,
  Filter,
  Calendar,
  Clock,
  Users,
  ChevronRight,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { CATEGORIES } from '../data';

export default function AllEvents() {
  const { events } = useEvents();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDate, setSelectedDate] = useState('');

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || event.category === selectedCategory;
    const matchesDate = !selectedDate || event.date === selectedDate;
    return matchesSearch && matchesCategory && matchesDate;
  });

  const sortedEvents = filteredEvents.sort(
    (a, b) => new Date(a.date) - new Date(b.date)
  );

  const categoryColors = {
    Technology: 'bg-blue-100 text-blue-700',
    Cultural: 'bg-purple-100 text-purple-700',
    Workshop: 'bg-green-100 text-green-700',
    Sports: 'bg-orange-100 text-orange-700',
    Career: 'bg-pink-100 text-pink-700',
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Events</h1>
          <p className="text-gray-600">
            Browse upcoming campus events and register to participate
          </p>
        </div>
        <button
          onClick={() => navigate('/events/create')}
          className="btn-primary hidden md:block flex items-center gap-2"
        >
          <Users className="w-4 h-4" /> Add New Event
        </button>
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search events by title, keyword, or organizer..."
              className="input-field w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              className="input-field md:w-48"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <input
              type="date"
              className="input-field md:w-48"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedDate('');
            }}
            className="btn-secondary flex items-center gap-2"
          >
            Reset
          </button>
        </div>

        <div className="flex flex-wrap gap-2 text-sm">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedEvents.length > 0 ? (
          sortedEvents.map((event) => (
            <EventCard key={event.id} event={event} categoryColors={categoryColors} />
          ))
        ) : (
          <div className="col-span-3 text-center py-12">
            <div className="text-gray-300 mb-3">
              <Search className="w-10 h-10 mx-auto opacity-50" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No events found</h3>
            <p className="text-gray-500">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}


function EventCard({ event, categoryColors }) {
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
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
}
