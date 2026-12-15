import {
  LayoutDashboard,
  Calendar,
  Users,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useEvents } from '../context/EventContext';

export default function AdminDashboard() {
  const { events, registrations } = useEvents();
  const navigate = useNavigate();

  const totalEvents = events.length;
  const totalRegistrations = registrations.length;
  const activeRegistrations = registrations.filter(
    (r) => r.status === 'Confirmed'
  ).length;
  const upcomingEvents = events
    .slice()
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const stats = [
    { label: 'Total Events', value: totalEvents, icon: Calendar },
    { label: 'Total Registrations', value: totalRegistrations, icon: Users },
    { label: 'Active Registrations', value: activeRegistrations, icon: Users },
    { label: 'Upcoming Events', value: upcomingEvents.length, icon: AlertCircle },
  ];

  const quickActions = [
    {
      label: 'Add New Event',
      description: 'Create a new campus event',
      path: '/events/create',
      icon: 'plus',
    },
    {
      label: 'Manage Events',
      description: 'Edit or delete existing events',
      path: '/events',
      icon: 'edit',
    },
    {
      label: 'View Registrations',
      description: 'See all student registrations',
      path: '/admin/registrations',
      icon: 'list',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Manage campus events and track student registrations
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {stat.value}
                </p>
              </div>
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <LayoutDashboard className="w-4 h-4 text-blue-600" />
            Quick Actions
          </h3>
          <div className="space-y-3">
            {quickActions.map((action) => (
              <Link
                key={action.label}
                to={action.path}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-200 transition-colors text-left"
              >
                <div>
                  <p className="font-medium text-gray-900">{action.label}</p>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400" />
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 card p-6">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            Upcoming Events
          </h3>
          <div className="space-y-4">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((ev) => (
                <div key={ev.id} className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-medium text-gray-900">{ev.title}</p>
                    <p className="text-sm text-gray-500">
                      {ev.date} • {ev.time} • {ev.venue}
                    </p>
                  </div>
                  <Link
                    to={`/events/${ev.id}`}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700"
                  >
                    View
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">
                No upcoming events scheduled.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
