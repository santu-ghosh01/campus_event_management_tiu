import {
  Save,
  Trash2,
  Calendar,
  Clock,
  Users,
  ArrowLeft,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useEvents } from '../context/EventContext';
import { CATEGORIES } from '../data';

export default function AdminEvents() {
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = !!id;
  const eventToEdit = events.find((e) => e.id === id);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Technology',
    date: '',
    time: '',
    venue: '',
    description: '',
    capacity: '',
    image: '',
    organizer: '',
  });

  useEffect(() => {
    if (isEditMode && eventToEdit) {
      setFormData({
        title: eventToEdit.title,
        category: eventToEdit.category,
        date: eventToEdit.date,
        time: eventToEdit.time,
        venue: eventToEdit.venue,
        description: eventToEdit.description,
        capacity: eventToEdit.capacity.toString(),
        image: eventToEdit.image,
        organizer: eventToEdit.organizer,
      });
    }
  }, [isEditMode, eventToEdit]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const eventData = {
      ...formData,
      capacity: Number(formData.capacity),
    };
    if (isEditMode) {
      updateEvent(id, eventData);
    } else {
      addEvent(eventData);
    }
    navigate('/events');
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(id);
      navigate('/events');
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/events" className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Events
        </Link>
        <h1 className="text-xl font-bold text-gray-900">
          {isEditMode ? 'Edit Event' : 'Add New Event'}
        </h1>
      </div>
      <div className="card p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Title
            </label>
            <input
              type="text"
              className="input-field"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              required
              placeholder="e.g. TechHack Annual Hackathon"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                className="input-field"
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
              >
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date
              </label>
              <input
                type="date"
                className="input-field"
                value={formData.date}
                onChange={(e) => handleChange('date', e.target.value)}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time
              </label>
              <input
                type="time"
                className="input-field"
                value={formData.time}
                onChange={(e) => handleChange('time', e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Capacity
              </label>
              <input
                type="number"
                className="input-field"
                value={formData.capacity}
                onChange={(e) => handleChange('capacity', e.target.value)}
                required
                min="1"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Venue
            </label>
            <input
              type="text"
              className="input-field"
              value={formData.venue}
              onChange={(e) => handleChange('venue', e.target.value)}
              required
              placeholder="e.g. Engineering Auditorium"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Organizer
            </label>
            <input
              type="text"
              className="input-field"
              value={formData.organizer}
              onChange={(e) => handleChange('organizer', e.target.value)}
              required
              placeholder="e.g. Computer Science Department"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="url"
              className="input-field"
              value={formData.image}
              onChange={(e) => handleChange('image', e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              className="input-field min-h-[100px]"
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              required
              placeholder="Describe the event..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="btn-primary flex-1 py-3 flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />{' '}
              {isEditMode ? 'Update Event' : 'Create Event'}
            </button>
            {isEditMode && (
              <button
                type="button"
                onClick={handleDelete}
                className="btn-danger flex-1 py-3 flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            )}
            <Link
              to="/events"
              className="btn-secondary flex-1 py-3 flex items-center justify-center gap-2"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}