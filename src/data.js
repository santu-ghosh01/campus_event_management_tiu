export const initialEvents = [
  {
    id: '1',
    title: 'TechHack Annual Hackathon 2026',
    category: 'Technology',
    date: '2026-04-15',
    time: '09:00 AM',
    venue: 'Engineering Auditorium, Block A',
    description: 'Join 48 hours of non-stop coding, innovation, and prototyping. Exciting cash prizes, mentorship from industry experts, and food provided!',
    capacity: 150,
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
    organizer: 'Computer Science Department'
  },
  {
    id: '2',
    title: 'Rhythm 2026: Inter-College Cultural Fest',
    category: 'Cultural',
    date: '2026-04-20',
    time: '04:00 PM',
    venue: 'Main Open-Air Amphitheatre',
    description: 'Experience dazzling dance performances, musical bands, fashion show, and dramatic arts. Come support your college icons!',
    capacity: 500,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    organizer: 'Student Cultural Council'
  },
  {
    id: '3',
    title: 'AI & Future of Work Symposium',
    category: 'Workshop',
    date: '2026-04-28',
    time: '11:00 AM',
    venue: 'Seminar Hall 2, IT Block',
    description: 'An insightful technical session on Generative AI, machine learning engineering, and ethical automation led by leading AI researchers.',
    capacity: 100,
    image: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    organizer: 'AI Research Club'
  },
  {
    id: '4',
    title: 'Inter-Departmental T20 Cricket Championship',
    category: 'Sports',
    date: '2026-05-05',
    time: '08:30 AM',
    venue: 'University Sports Complex Ground',
    description: 'Cheer for your department team as battlers compete for the glittering Campus Cricket trophy. Refreshments and seating arranged.',
    capacity: 300,
    image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=800&q=80',
    organizer: 'Department of Physical Education'
  },
  {
    id: '5',
    title: 'Global Career Fair & Startup Meet',
    category: 'Career',
    date: '2026-05-12',
    time: '10:00 AM',
    venue: 'University Convention Centre',
    description: 'Network with recruiters from top MNCs and exciting early-stage startups. Bring your updated resume and portfolio.',
    capacity: 400,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    organizer: 'Placement & Career Cell'
  }
];

export const initialRegistrations = [
  {
    id: 'reg-1',
    eventId: '1',
    eventTitle: 'TechHack Annual Hackathon 2026',
    name: 'Alex Morgan',
    email: 'alex.morgan@campus.edu',
    department: 'Computer Science',
    studentId: 'CS2026019',
    registeredAt: '2026-03-30 14:22:10',
    status: 'Confirmed'
  },
  {
    id: 'reg-2',
    eventId: '3',
    eventTitle: 'AI & Future of Work Symposium',
    name: 'Alex Morgan',
    email: 'alex.morgan@campus.edu',
    department: 'Computer Science',
    studentId: 'CS2026019',
    registeredAt: '2026-04-01 09:15:40',
    status: 'Confirmed'
  }
];

export const CATEGORIES = ['All', 'Technology', 'Cultural', 'Workshop', 'Sports', 'Career'];
