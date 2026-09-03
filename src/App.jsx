import React, { useState } from 'react';

const courses = [
  {
    id: 1,
    name: 'State Board Tutoring',
    tag: 'Starting Rate',
    tagColor: 'bg-emerald-600 text-white',
    description: 'Personalized 1-on-1 home tutoring aligned with the State Board curriculum. Focuses on core concepts, school homework, and board exam preparation.',
    features: ['In-person home sessions', 'Vetted local tutors', 'Weekly chapter tests', 'Flexible schedule options'],
    fee: '₹400/hour',
  },
  {
    id: 2,
    name: 'CBSE Board Tutoring',
    tag: 'Most Popular',
    tagColor: 'bg-brand-600 text-white',
    description: 'Expert home tuition following the CBSE syllabus and NCERT guidelines. Ideal for student-centered learning and board excellence.',
    features: ['Personalized attention', 'NCERT-aligned practice', 'Regular progress tracking', 'Doubt solving sessions'],
    fee: '₹500/hour',
  },
  {
    id: 3,
    name: 'ICSE Board Tutoring',
    tag: 'Academic Focus',
    tagColor: 'bg-amber-500 text-white',
    description: 'Detailed, conceptual home tutoring matching the extensive ICSE & ISC curriculums. Builds strong analytical and practical skills.',
    features: ['Expert subject mentors', 'Comprehensive curriculum', 'Previous year papers', 'Detailed feedback sessions'],
    fee: '₹600/hour',
  },
  {
    id: 4,
    name: '11th & 12th Grade Tutoring',
    tag: 'Board Specialized',
    tagColor: 'bg-purple-600 text-white',
    description: 'Advanced tutoring for Junior College students (Science, Commerce, Arts). Focused preparation for final boards and entrance foundations.',
    features: ['Specialized professors', 'Subject-specific focus', 'Regular test series', 'Time-management training'],
    fee: '₹1000/hour',
  },
];

const tutors = [
  {
    id: 1,
    name: 'Sunil Tambat',
    image: '/Tutor5.jpeg',
    initials: 'ST',
    avatarColor: 'from-pink-500 to-rose-600',
    location: 'Aurangabad, Maharashtra',
    subjects: ['Biology', 'Chemistry', 'Science'],
    board: 'State Board & CBSE',
    experience: '6 Years',
    qualification: 'B.Ed. M.Ed. M.Phill',
    rating: 4.9,
    reviews: 65,
    rate: '₹550/hour',
    verified: true,
    badge: 'Highly Rated',
    badgeColor: 'bg-pink-100 text-pink-700',
    bio: 'Dedicated science educator with a knack for making biology and chemistry engaging. Uses flowcharts and practical examples.',
    availableSlots: ['Morning', 'Afternoon', 'Evening'],
  },
  {
    id: 2,
    name: 'Neha Patil',
    image: '/Tutor1.jpeg',
    initials: 'NP',
    avatarColor: 'from-brand-500 to-brand-700',
    location: 'Aurangabad, Maharashtra',
    subjects: ['Economics', 'Commerce', 'Business Studies'],
    board: 'CBSE & State Board',
    experience: '2 Years',
    qualification: 'M.Sc',
    rating: 4.9,
    reviews: 34,
    rate: '₹500/hour',
    verified: true,
    badge: 'Top Rated',
    badgeColor: 'bg-brand-100 text-brand-700',
    bio: 'Experienced tutor passionate about teaching students who are eager to learn. Specializes in board exam preparation and concept clarity.',
    availableSlots: ['Morning', 'Evening'],
  },
  {
    id: 3,
    name: 'Shrusti Tambat',
    image: '/Tutor2.jpeg',
    initials: 'ST',
    avatarColor: 'from-emerald-500 to-emerald-700',
    location: 'Aurangabad, Maharashtra',
    subjects: ['Mathematics', 'Science', 'Physics'],
    board: 'State Board & CBSE',
    experience: '3 Years',
    qualification: 'Electrical Engineering',
    rating: 4.8,
    reviews: 42,
    rate: '₹450/hour',
    verified: true,
    badge: 'Popular',
    badgeColor: 'bg-emerald-100 text-emerald-700',
    bio: 'Simplifies complex concepts into easy-to-understand language. Focuses on interactive learning and strong fundamentals.',
    availableSlots: ['Morning', 'Afternoon'],
  },
  {
    id: 4,
    name: 'Pranav Tambat',
    image: '/Tutor3.jpeg',
    initials: 'PT',
    avatarColor: 'from-purple-500 to-purple-700',
    location: 'Aurangabad, Maharashtra',
    subjects: ['English', 'Science', 'Social Science'],
    board: 'CBSE & ICSE',
    experience: '5 Years',
    qualification: 'Computer Science Engineering',
    rating: 4.8,
    reviews: 58,
    rate: '₹500/hour',
    verified: true,
    badge: 'Experienced',
    badgeColor: 'bg-purple-100 text-purple-700',
    bio: 'Passionate educator with 5 years of home tutoring experience. Helps students build strong conceptual and analytical skills.',
    availableSlots: ['Afternoon', 'Evening'],
  },
  {
    id: 5,
    name: 'Ishwar Patil',
    image: '/Tutor4.jpeg',
    initials: 'IP',
    avatarColor: 'from-amber-500 to-orange-600',
    location: 'Aurangabad, Maharashtra',
    subjects: ['Mathematics', 'Science', 'Physics'],
    board: 'CBSE',
    experience: '7 Years',
    qualification: 'M.Sc',
    rating: 5.0,
    reviews: 92,
    rate: '₹600/hour',
    verified: true,
    badge: 'Expert',
    badgeColor: 'bg-amber-100 text-amber-700',
    bio: 'Senior tutor with 7+ years of experience specializing in Science and Maths. Uses visual and problem-solving techniques for deep understanding.',
    availableSlots: ['Morning', 'Evening'],
  },
  {
    id: 6,
    name: 'Vaishali Tambat',
    image: '/Tutor6.jpeg',
    initials: 'VT',
    avatarColor: 'from-slate-600 to-slate-800',
    location: 'Aurangabad, Maharashtra',
    subjects: ['Accountancy', 'Mathematics', 'Science'],
    board: 'All Boards',
    experience: '8 Years',
    qualification: 'M.A.',
    rating: 5.0,
    reviews: 110,
    rate: '₹700/hour',
    verified: true,
    badge: 'Senior Mentor',
    badgeColor: 'bg-slate-100 text-slate-700',
    bio: 'Senior Mentor at Tambat Education. Dedicated educator with 8+ years of experience delivering excellent results.',
    availableSlots: ['Evening'],
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    score: '95% in State Board',
    avatar: 'PS',
    color: 'bg-brand-600',
    text: '"The home tutor from Home Tutorial transformed my study habits. Getting personalized 1-on-1 attention at my desk made math so much easier. I went from 72% to 95% in one year!"',
  },
  {
    name: 'Rohan Mehta',
    score: '98% in CBSE Board',
    avatar: 'RM',
    color: 'bg-brand-600',
    text: '"Having a dedicated private tutor at home gave me the exact support I needed. I could ask questions freely and learn at my own speed. The progress tracking gave my parents peace of mind."',
  },
  {
    name: 'Ananya Patil',
    score: '96% in ICSE Grade 12',
    avatar: 'AP',
    color: 'bg-purple-600',
    text: '"Saved hours of travel time by switching to home tutoring. The tutors are highly qualified and professional. The conceptual clarity I gained helped me top my school exams!"',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? 'text-amber-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function DemoModal({ tutor, onClose }) {
  const [demoForm, setDemoForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    subject: tutor ? tutor.subjects[0] : '',
    tutorName: tutor ? tutor.name : '',
    grade: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDemoForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message =
      `Hello Tambat Education Home Tutorial! 🎓\n\n` +
      `I would like to book a *FREE Demo Session*. Here are my details:\n\n` +
      `👤 *Name:* ${demoForm.name}\n` +
      `📞 *Phone:* ${demoForm.phone}\n` +
      `👨‍🏫 *Preferred Tutor:* ${demoForm.tutorName}\n` +
      `📚 *Subject:* ${demoForm.subject}\n` +
      `🎒 *Grade / Class:* ${demoForm.grade}\n` +
      `📅 *Preferred Date:* ${demoForm.date}\n` +
      `🕐 *Preferred Time:* ${demoForm.time}`;
    const url = `https://wa.me/919822992383?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  if (!tutor) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-auto overflow-hidden">
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 px-8 py-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            aria-label="Close modal"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${tutor.avatarColor} flex items-center justify-center text-white font-black text-lg border-2 border-white/30 shadow-lg`}>
              {tutor.initials}
            </div>
            <div>
              <div className="text-xs font-bold text-brand-200 uppercase tracking-widest mb-0.5">Book Free Demo With</div>
              <div className="text-xl font-black">{tutor.name}</div>
              <div className="text-brand-200 text-xs mt-0.5">{tutor.subjects.join(' • ')}</div>
            </div>
          </div>
          <div className="mt-4 bg-white/10 rounded-xl px-4 py-2.5 text-xs text-brand-100">
            🎁 <strong className="text-white">100% FREE</strong> — No charges for the demo session. No commitment required.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4 max-h-[60vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Your Name *</label>
              <input
                id="demo-name"
                type="text"
                name="name"
                value={demoForm.name}
                onChange={handleChange}
                placeholder="Full name"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Phone Number *</label>
              <input
                id="demo-phone"
                type="tel"
                name="phone"
                value={demoForm.phone}
                onChange={handleChange}
                placeholder="+91 XXXXX XXXXX"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5">Preferred Tutor</label>
            <input
              type="text"
              name="tutorName"
              value={demoForm.tutorName}
              readOnly
              className="w-full px-3 py-2.5 rounded-xl border border-gray-100 bg-gray-50 text-gray-600 text-sm cursor-not-allowed"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Subject *</label>
              <select
                id="demo-subject"
                name="subject"
                value={demoForm.subject}
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-white transition-all"
              >
                {tutor.subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Student Grade *</label>
              <select
                id="demo-grade"
                name="grade"
                value={demoForm.grade}
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-white transition-all"
              >
                <option value="">Select grade…</option>
                {['Grade 1–4 (Primary)', 'Grade 5–7 (Middle)', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'Diploma / College'].map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Preferred Date *</label>
              <input
                id="demo-date"
                type="date"
                name="date"
                value={demoForm.date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5">Preferred Time *</label>
              <select
                id="demo-time"
                name="time"
                value={demoForm.time}
                onChange={handleChange}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-white transition-all"
              >
                <option value="">Select time…</option>
                {['7:00 AM – 9:00 AM', '9:00 AM – 11:00 AM', '11:00 AM – 1:00 PM', '2:00 PM – 4:00 PM', '4:00 PM – 6:00 PM', '6:00 PM – 8:00 PM'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            id="demo-submit-btn"
            className="w-full py-3.5 rounded-xl bg-brand-600 text-white font-black text-sm hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.57 1.977 14.1 1.053 11.998 1.053c-5.437 0-9.861 4.37-9.866 9.8-.001 2.028.532 4.004 1.547 5.751L2.656 21.03l4.636-1.22c-.242-.32-.244-.325-.645-.656zM17.15 14.73c-.28-.14-1.65-.81-1.91-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.89 1.1-.16.19-.32.21-.6.07-.28-.14-1.182-.437-2.251-1.392-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.48.14-.16.19-.28.28-.46.09-.18.05-.33-.02-.47-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49-.16-.01-.35-.01-.54-.01-.19 0-.51.07-.78.37-.27.3-1.03 1.01-1.03 2.46s1.05 2.85 1.2 3.04c.15.19 2.07 3.16 5.01 4.43.7.3 1.25.48 1.68.62.7.22 1.34.19 1.84.11.56-.08 1.65-.67 1.88-1.32.23-.64.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z" />
            </svg>
            Book FREE Demo on WhatsApp →
          </button>
          <p className="text-center text-xs text-gray-400">We'll confirm your demo session within 2 hours via WhatsApp</p>
        </form>
      </div>
    </div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    plan: '',
    requirements: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const { name, phone, plan, requirements } = formData;
    
    const message = `Hello Tambat Education Home Tutorial!\n\nI'm interested in home tutoring. Here are my details:\n\n` +
      `👤 *Name:* ${name || 'Not provided'}\n` +
      `📞 *Phone Number:* ${phone || 'Not provided'}\n` +
      `📚 *Plan / Board:* ${plan || 'Not selected'}\n` +
      `💬 *Requirements / Grade:* ${requirements || 'Not provided'}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/919822992383?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* Demo Modal */}
      {selectedTutor && (
        <DemoModal tutor={selectedTutor} onClose={() => setSelectedTutor(null)} />
      )}

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#home" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-lg shadow-lg">
                TE
              </div>
              <span className="text-xl font-black text-gray-900 tracking-tight">
                Tambat Education Home <span className="text-brand-600">Tutorial</span>
              </span>
            </a>

            <nav className="hidden md:flex space-x-1">
              {['Home', 'Plans', 'Tutors', 'About', 'Testimonials', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 rounded-lg text-gray-600 hover:text-brand-600 hover:bg-brand-50 font-medium transition-all text-sm"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="hidden md:block">
              <a href="#contact" className="px-6 py-2.5 rounded-full bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30 transition-all active:scale-95">
                Find a Tutor →
              </a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-600 hover:text-brand-600 p-2"
            >
              {mobileMenuOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              {['Home', 'Plans', 'Tutors', 'About', 'Testimonials', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-600 hover:text-brand-600 hover:bg-brand-50 font-medium rounded-lg transition-all"
                >
                  {item}
                </a>
              ))}
              <a href="#contact" className="block mt-3 mx-4 px-6 py-3 rounded-full bg-brand-600 text-white font-semibold text-center hover:bg-brand-700 transition-all">
                Find a Tutor
              </a>
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow">

        {/* ── HERO ── */}
        <section id="home" className="relative pt-20 pb-24 lg:pt-8 lg:pb-36 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] opacity-25 bg-gradient-to-b from-brand-100 via-amber-50 to-transparent rounded-[100%] blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 right-0 w-80 h-80 opacity-10 bg-brand-300 rounded-full blur-3xl -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              <div className="text-center lg:text-left">
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold mb-6 border border-brand-100">
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                  Premium 1-on-1 Home Tuitions
                </span>

                <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-gray-900 tracking-tight leading-[1.05] mb-6">
                  Personalized<br />
                  Learning in{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-700">
                    Your Own Home
                  </span>
                </h1>

                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Get vetted, experienced home tutors for your child. Custom learning pace, personalized attention, and regular progress reports—all in the comfort and safety of home.
                </p>

                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
                  <a href="#tutors" className="px-8 py-4 rounded-full bg-brand-600 text-white font-bold text-base hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/25 transition-all active:scale-95 flex items-center justify-center gap-2 group">
                    Meet Our Tutors
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  <a href="#about" className="px-8 py-4 rounded-full bg-white text-gray-700 font-bold text-base border-2 border-gray-200 hover:border-brand-500 hover:text-brand-600 transition-all active:scale-95 flex items-center justify-center">
                    Why Home Tutoring?
                  </a>
                </div>

                <div className="grid grid-cols-4 gap-4 pt-8 border-t border-gray-100 text-left">
                  {[
                    { val: '10+', label: 'Years Exp.' },
                    { val: '3k+', label: 'Vetted Tutors' },
                    { val: '98%', label: 'Improvement' },
                    { val: '1-on-1', label: 'Dedicated Focus' },
                  ].map(({ val, label }) => (
                    <div key={label}>
                      <div className="text-2xl lg:text-3xl font-black text-gray-900">{val}</div>
                      <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-500 to-brand-300 rounded-[2.5rem] blur-xl opacity-20" />
                <div className="absolute -top-4 -right-4 z-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-gray-100">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">98% Success Rate</div>
                    <div className="text-xs text-gray-500">Grade Improvement</div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 z-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-gray-100">
                  <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 font-black text-sm">
                    🏠
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Personalized Learning</div>
                    <div className="text-xs text-gray-500">Learn at Home</div>
                  </div>
                </div>

                <img
                  src="/hero_tutoring.png"
                  alt="Student learning at home with private tutor"
                  className="relative w-full rounded-[2rem] shadow-2xl border-4 border-white object-cover aspect-[4/3] lg:aspect-square"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section id="features" className="py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Why Choose Us</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">The Home Tutorial Advantage</h2>
              <p className="mt-4 text-gray-500 max-w-2xl mx-auto">Three pillars that represent our dedication to customized, comfortable, and top-tier tutoring.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { img: '/feature_tutor.png', title: 'Vetted Expert Tutors', desc: 'Every tutor goes through a background check and subject test, ensuring safe, top-quality guidance at your home.' },
                { img: '/feature_plan.png', title: 'Customized Learning Plans', desc: "We match your child's pace, target their weak spots, and design a customized roadmap for academic growth." },
                { img: '/feature_parent.png', title: 'Regular Progress Reports', desc: "Get regular feedback and weekly reports to track your child's progress, lessons covered, and improvements." },
              ].map(({ img, title, desc }) => (
                <div key={title} className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:border-brand-100 transition-all duration-300 group overflow-hidden flex flex-col">
                  <div className="h-52 overflow-hidden relative">
                    <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="p-8 flex-grow">
                    <h3 className="text-xl font-black text-gray-900 mb-3">{title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLANS ── */}
        <section id="plans" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Affordable Pricing</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">Our Tutoring Plans</h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">Select the plan that matches your board and grade level. Transparent hourly pricing with no hidden charges.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((course) => (
                <div key={course.id} className="relative bg-white border-2 border-gray-100 rounded-3xl p-6 hover:border-brand-200 hover:shadow-xl transition-all duration-300 flex flex-col group">
                  <span className={`absolute top-6 right-6 text-[10px] font-bold px-2.5 py-0.5 rounded-full ${course.tagColor}`}>
                    {course.tag}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-brand-50 flex items-center justify-center mb-5 group-hover:bg-brand-600 transition-colors">
                    <svg className="w-6 h-6 text-brand-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <h3 className="text-base font-black text-gray-900 mb-2 pr-12">{course.name}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4 flex-grow">{course.description}</p>
                  <ul className="space-y-2 mb-6">
                    {course.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <svg className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="border-t border-gray-100 pt-5 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Rate</div>
                      <div className="text-lg font-black text-gray-900">{course.fee}</div>
                    </div>
                    <a href="#tutors" className="px-4 py-2 rounded-full bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition-all active:scale-95">
                      Book Tutor →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TUTORS ── */}
        <section id="tutors" className="py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Our Educators</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">Meet Our Expert Tutors</h2>
              <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
                All our tutors are background-verified, subject-tested, and dedicated to giving your child the best 1-on-1 learning experience at home.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tutors.map((tutor) => (
                <div
                  key={tutor.id}
                  className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-100 transition-all duration-300 flex flex-col overflow-hidden group"
                >
                  <div className="relative p-6 pb-0">
                    <span className={`absolute top-5 right-5 text-[10px] font-bold px-2.5 py-1 rounded-full ${tutor.badgeColor}`}>
                      {tutor.badge}
                    </span>

                    <div className="flex items-start gap-4 mb-4">
                      {tutor.image ? (
                        <img
                          src={tutor.image}
                          alt={tutor.name}
                          className="w-16 h-16 rounded-2xl object-cover flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tutor.avatarColor} flex items-center justify-center text-white font-black text-xl flex-shrink-0 shadow-lg group-hover:scale-105 transition-transform`}>
                          {tutor.initials}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <h3 className="font-black text-gray-900 text-base truncate">{tutor.name}</h3>
                          {tutor.verified && (
                            <svg className="w-4 h-4 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <div className="text-xs text-gray-500 flex items-center gap-1 mb-1">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {tutor.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <StarRating rating={tutor.rating} />
                          <span className="text-xs font-bold text-gray-700">{tutor.rating}</span>
                          <span className="text-xs text-gray-400">({tutor.reviews} reviews)</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tutor.subjects.map((s) => (
                        <span key={s} className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-100">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mx-6 border-t border-gray-100" />

                  <div className="px-6 py-4 grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-0.5">Experience</div>
                      <div className="text-sm font-black text-gray-800">{tutor.experience}</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-0.5">Board</div>
                      <div className="text-sm font-black text-gray-800 leading-tight">{tutor.board}</div>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mb-0.5">Qualification</div>
                      <div className="text-sm font-black text-gray-800">{tutor.qualification}</div>
                    </div>
                  </div>

                  <div className="px-6 pb-4">
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{tutor.bio}</p>
                  </div>

                  <div className="px-6 pb-4 flex items-center gap-2 flex-wrap">
                    <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">Available:</span>
                    {tutor.availableSlots.map((slot) => (
                      <span key={slot} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-50 text-green-700 border border-green-100">
                        {slot}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto border-t border-gray-100 px-6 py-4 flex items-center justify-between bg-gray-50/50">
                    <div>
                      <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wide">Hourly Rate</div>
                      <div className="text-base font-black text-gray-900">{tutor.rate}</div>
                    </div>
                    <button
                      id={`book-demo-${tutor.id}`}
                      onClick={() => setSelectedTutor(tutor)}
                      className="px-5 py-2.5 rounded-full bg-brand-600 text-white text-xs font-black hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25 transition-all active:scale-95 flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 002 2v12a2 2 0 002 2z" />
                      </svg>
                      Book FREE Demo
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <div className="inline-flex items-center gap-3 bg-brand-50 border border-brand-100 rounded-2xl px-8 py-5">
                <span className="text-2xl">🎓</span>
                <div className="text-left">
                  <div className="font-black text-gray-900 text-sm">Don't see your subject?</div>
                  <div className="text-xs text-gray-500">We have 50+ tutors for all subjects. Contact us and we'll match you!</div>
                </div>
                <a
                  href="#contact"
                  className="ml-4 px-5 py-2.5 rounded-full bg-brand-600 text-white text-xs font-black hover:bg-brand-700 transition-all active:scale-95 whitespace-nowrap"
                >
                  Contact Us →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-24 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-200 to-amber-100 rounded-[2.5rem] blur-xl opacity-40" />
                <img
                  src="/about_tutoring.png"
                  alt="1-on-1 tutoring math explanation at home"
                  className="relative w-full rounded-[2rem] shadow-2xl border-4 border-white object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100 max-w-[200px]">
                  <div className="text-3xl font-black text-brand-600">1-on-1</div>
                  <div className="text-sm font-semibold text-gray-700 leading-tight mt-1">Focused Attention, Better Grades</div>
                </div>
              </div>

              <div>
                <span className="text-xs text-brand-600 font-black tracking-widest uppercase">About Us</span>
                <h2 className="mt-2 text-4xl font-black text-gray-900 tracking-tight mb-6">
                  No Crowded Classrooms.<br />
                  <span className="text-brand-600">Just Focused Learning.</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Home Tutorial connects students with expert tutors for interactive, one-on-one sessions at home. We believe school and coaching center learning is not a one-size-fits-all model. In a room of 40, students hesitate to ask questions.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  By eliminating travel time and classroom distractions, our students focus entirely on learning, asking questions without hesitation, and mastering core concepts at their own comfortable pace.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '🎯', title: 'No Distractions', desc: '100% focused attention on a single student during the entire session.' },
                    { icon: '👨‍🏫', title: 'Matched Tutors', desc: "Tutors are carefully handpicked to suit your child's learning speed and style." },
                    { icon: '📅', title: 'Flexible Hours', desc: "Schedule tutor visits at times that work best for your child's routine." },
                    { icon: '📈', title: 'Verified Success', desc: '98% of parents report visible improvements in confidence and test scores within 3 months.' },
                  ].map(({ icon, title, desc }) => (
                    <div key={title} className="bg-gray-50 rounded-2xl p-5 border border-gray-100 hover:border-brand-100 hover:shadow-md transition-all">
                      <div className="text-2xl mb-2">{icon}</div>
                      <div className="font-bold text-gray-900 text-sm mb-1">{title}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section id="testimonials" className="py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Student Stories</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">What Our Students Say</h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">Real stories from real parents and students who transformed their academic futures with Home Tutorial.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map(({ name, score, avatar, color, text }) => (
                <div key={name} className="relative bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="text-brand-100 mb-4">
                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 32 32">
                      <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7.334C7.668 11.532 9.334 10 12 10V8H10zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6.666C21.668 11.532 23.334 10 26 10V8h-2z" />
                    </svg>
                  </div>
                  <p className="text-gray-700 leading-relaxed text-sm mb-8 italic">{text}</p>
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                    <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-white font-black text-sm flex-shrink-0`}>
                      {avatar}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{name}</div>
                      <div className="text-xs text-brand-600 font-semibold">{score}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA / ENROLL ── */}
        <section id="enroll" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700" />
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.07) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500 rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-300 rounded-full opacity-10 blur-3xl" />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-xs text-brand-200 font-black tracking-widest uppercase mb-4">Quality Education at Home</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Ready to Give Your Child <br />
              the 1-on-1 Advantage?
            </h2>
            <p className="text-brand-100 text-lg mb-10 max-w-2xl mx-auto">
              Get matched with a certified home tutor in your area. Provide your child with personalized attention and experience hassle-free academic growth.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#tutors" className="px-8 py-4 rounded-full bg-white text-brand-700 font-black text-lg hover:bg-brand-50 hover:shadow-2xl transition-all active:scale-95">
                Browse Tutors & Book Demo →
              </a>
              <a href="#plans" className="px-8 py-4 rounded-full bg-transparent text-white font-black text-lg border-2 border-white/30 hover:border-white/70 hover:bg-white/10 transition-all active:scale-95">
                View Pricing Plans
              </a>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Get In Touch</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">Request a Tutor</h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">Fill in the details below, and our coordinator will get in touch with you to match the best tutor within 24 hours.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: '📍', title: 'Coverage Area', lines: ['Providing Home Tutors across', 'all major sectors in the city.'] },
                { icon: '📞', title: 'Talk to Coordinator', lines: ['+91 9822992383', 'Mon–Sat, 8am–8pm'] },
                { icon: '✉️', title: 'Email Us', lines: ['suniltambat.tambat@gmail.com', 'We reply within 24 hours'] },
              ].map(({ icon, title, lines }) => (
                <div key={title} className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-100 transition-all">
                  <div className="text-4xl mb-4">{icon}</div>
                  <h3 className="font-black text-gray-900 mb-2">{title}</h3>
                  {lines.map((l) => <p key={l} className="text-gray-500 text-sm">{l}</p>)}
                </div>
              ))}
            </div>
            <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-10">
              <h3 className="text-2xl font-black text-gray-900 mb-8 text-center">Find a Tutor</h3>
              <form className="space-y-5" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Parent / Student Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Plan / Board Interested In</label>
                  <select
                    name="plan"
                    value={formData.plan}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-white transition-all"
                  >
                    <option value="">Select a plan…</option>
                    <option>State Board Tutoring (₹400/hr)</option>
                    <option>CBSE Board Tutoring (₹500/hr)</option>
                    <option>ICSE Board Tutoring (₹600/hr)</option>
                    <option>11th & 12th Grade Tutoring (₹1000/hr)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Student Grade & Specific Requirements</label>
                  <textarea
                    rows={4}
                    name="requirements"
                    value={formData.requirements}
                    onChange={handleInputChange}
                    placeholder="E.g., Grade 9 CBSE, math and science support, schedule preference..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm resize-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-brand-600 text-white font-black text-base hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.57 1.977 14.1 1.053 11.998 1.053c-5.437 0-9.861 4.37-9.866 9.8-.001 2.028.532 4.004 1.547 5.751L2.656 21.03l4.636-1.22c-.242-.32-.244-.325-.645-.656zM17.15 14.73c-.28-.14-1.65-.81-1.91-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.89 1.1-.16.19-.32.21-.6.07-.28-.14-1.182-.437-2.251-1.392-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.48.14-.16.19-.28.28-.46.09-.18.05-.33-.02-.47-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49-.16-.01-.35-.01-.54-.01-.19 0-.51.07-.78.37-.27.3-1.03 1.01-1.03 2.46s1.05 2.85 1.2 3.04c.15.19 2.07 3.16 5.01 4.43.7.3 1.25.48 1.68.62.7.22 1.34.19 1.84.11.56-.08 1.65-.67 1.88-1.32.23-.64.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z"/>
                  </svg>
                  Send Details on WhatsApp →
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-black text-sm">HT</div>
                <span className="text-xl font-black tracking-tight">Home Tutorial</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
                Connecting students with vetted, expert home tutors to unlock their full academic potential through personalized 1-on-1 home tutoring.
              </p>
              <div className="flex gap-3">
                {['📘', '📸', '▶️'].map((s, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-600 transition-colors text-sm">
                    {s}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-black mb-5 text-sm uppercase tracking-wider text-gray-300">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Plans', 'Tutors', 'About', 'Testimonials', 'Contact'].map((l) => (
                  <li key={l}><a href={`#${l.toLowerCase()}`} className="text-gray-400 hover:text-brand-400 transition-colors text-sm">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-5 text-sm uppercase tracking-wider text-gray-300">Contact</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <div className="flex flex-col gap-3">
                  <a href="https://maps.app.goo.gl/VNB3xdSrXcfoAyARA" className="mb-4">
                    📍 Vishal Tower, Sector M, N-7, CIDCO, Chhatrapati Sambhajinagar, Maharashtra 431003
                  </a>
                  <a href="tel:+919822992383">
                    📞 +91 9822992383
                  </a>
                  <a href='mailto:suniltambat.tambat@gmail.com'><li>✉️ suniltambat.tambat@gmail.com</li></a>
                  <li>🕐 Mon–Sat: 8am – 8pm</li>
                </div>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
            <p>© {new Date().getFullYear()} Home Tutorial. All rights reserved. Built with ❤️ for our students.</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/919822992383"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-brand-600 text-white shadow-2xl hover:bg-brand-700 hover:scale-110 active:scale-95 transition-all duration-300 group flex items-center justify-center"
        aria-label="Contact us on WhatsApp"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.57 1.977 14.1 1.053 11.998 1.053c-5.437 0-9.861 4.37-9.866 9.8-.001 2.028.532 4.004 1.547 5.751L2.656 21.03l4.636-1.22c-.242-.32-.244-.325-.645-.656zM17.15 14.73c-.28-.14-1.65-.81-1.91-.91-.26-.09-.45-.14-.64.14-.19.28-.73.91-.89 1.1-.16.19-.32.21-.6.07-.28-.14-1.182-.437-2.251-1.392-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.32.42-.48.14-.16.19-.28.28-.46.09-.18.05-.33-.02-.47-.07-.14-.64-1.54-.88-2.11-.23-.56-.47-.48-.64-.49-.16-.01-.35-.01-.54-.01-.19 0-.51.07-.78.37-.27.3-1.03 1.01-1.03 2.46s1.05 2.85 1.2 3.04c.15.19 2.07 3.16 5.01 4.43.7.3 1.25.48 1.68.62.7.22 1.34.19 1.84.11.56-.08 1.65-.67 1.88-1.32.23-.64.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z"/>
        </svg>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 font-bold text-sm whitespace-nowrap transition-all duration-300">
          Chat with Us
        </span>
      </a>
    </div>
  );
}

export default App;
