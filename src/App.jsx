import { Suspense, lazy } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { EventProvider } from './context/EventContext';
import Layout from './layouts/Layout';
import Loading from './components/Loading';

const Home = lazy(() => import('./pages/Home'));
const AllEvents = lazy(() => import('./pages/AllEvents'));
const EventDetails = lazy(() => import('./pages/EventDetails'));
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminEvents = lazy(() => import('./pages/AdminEvents'));

export default function App() {
  return (
    <EventProvider>
      <Router>
        <Suspense fallback={<Loading />}>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<AllEvents />} />
              <Route path="/events/:id" element={<EventDetails />} />
              <Route path="/events/create" element={<AdminEvents />} />
              <Route path="/events/:id/edit" element={<AdminEvents />} />
              <Route path="/student/dashboard" element={<StudentDashboard />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </Suspense>
      </Router>
    </EventProvider>
  );
}

