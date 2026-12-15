import {
  List,
} from 'lucide-react';
import { useState } from 'react';
import { useEvents } from '../context/EventContext';
import { useAuth } from '../context/AuthContext';

export default function StudentDashboard() {
  const { registrations, cancelRegistration } = useEvents();
  const { currentUser } = useAuth();
  const [showCancelled, setShowCancelled] = useState(false);

  const userRegistrations = registrations.filter(
    (registration) =>
      registration.email?.toLowerCase() === currentUser?.email?.toLowerCase()
  );
  const activeRegs = userRegistrations.filter((r) => r.status === 'Confirmed');
  const cancelledRegs = userRegistrations.filter((r) => r.status === 'Cancelled');
  const visibleRegs = showCancelled ? cancelledRegs : activeRegs;

  const statusColors = {
    Confirmed: 'bg-green-100 text-green-700 border-green-200',
    Cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back, <span className="font-medium">{currentUser.name}</span>
          ({currentUser.studentId})
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card p-6">
          <p className="text-sm text-gray-500">Total Registrations</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">
            {userRegistrations.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500">Active</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {activeRegs.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-gray-500">Cancelled</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {cancelledRegs.length}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button
          onClick={() => setShowCancelled(!showCancelled)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
            showCancelled
              ? 'bg-red-50 text-red-600 border-red-200'
              : 'bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200'
          }`}
        >
          {showCancelled ? 'Hide Cancelled' : 'Show Cancelled'}
        </button>
      </div>

      <div className="card overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2">
            <List className="w-4 h-4 text-blue-600" />
            My Registrations
          </h3>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {visibleRegs.length} event{visibleRegs.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="divide-y divide-gray-100">
          {visibleRegs.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              {showCancelled ? 'No cancelled registrations.' : 'No active registrations.'}
            </div>
          ) : (
            visibleRegs.map((reg) => (
              <div key={reg.id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{reg.eventTitle}</p>
                  <p className="text-sm text-gray-500">
                    Registered on{' '}
                    {new Date(reg.registeredAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge text-xs border ${statusColors[reg.status]}`}>
                    {reg.status}
                  </span>
                  {reg.status === 'Confirmed' && (
                    <button
                      onClick={() => cancelRegistration(reg.id)}
                      className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
                    >
                      Cancel Registration
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
