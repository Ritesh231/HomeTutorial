import React, { useState } from 'react';

const courses = [
  {
    id: 1,
    name: 'Science & Maths (8th–10th)',
    tag: 'Most Popular',
    tagColor: 'bg-brand-600 text-white',
    description: 'Comprehensive coaching for SSC board students covering Physics, Chemistry, Maths, and Biology with regular test series.',
    features: ['Expert faculty', 'Weekly mock tests', 'Doubt-clearing sessions', 'Study materials included'],
    fee: '₹2,500/month',
  },
  {
    id: 2,
    name: 'JEE Foundation (9th–10th)',
    tag: 'High Demand',
    tagColor: 'bg-amber-500 text-white',
    description: 'Early start for IIT-JEE aspirants. Build a strong conceptual base in Maths and Science while keeping pace with board exams.',
    features: ['IIT-JEE aligned curriculum', 'Problem-solving workshops', 'Monthly assessments', 'Parent progress reports'],
    fee: '₹3,500/month',
  },
  {
    id: 3,
    name: 'NEET Preparation (11th–12th)',
    tag: 'New Batch',
    tagColor: 'bg-green-600 text-white',
    description: 'Focused NEET preparation with Biology, Chemistry and Physics. Includes previous year paper analysis and revision sessions.',
    features: ['NEET-pattern tests', 'Chapter-wise practice', 'Biology special batches', 'Online resources access'],
    fee: '₹4,000/month',
  },
];

const testimonials = [
  {
    name: 'Priya Sharma',
    score: '95% in SSC Board',
    avatar: 'PS',
    color: 'bg-brand-600',
    text: '"Tambat Classes changed my academic journey completely. The teachers are incredibly patient and the study material is top-notch. I went from 72% to 95% in just one year!"',
  },
  {
    name: 'Rohan Mehta',
    score: 'AIR 412 in JEE Mains',
    avatar: 'RM',
    color: 'bg-blue-600',
    text: '"The JEE Foundation batch gave me the edge I needed. The conceptual clarity I gained here helped me crack JEE Mains with an All India Rank of 412. Forever grateful!"',
  },
  {
    name: 'Ananya Patil',
    score: '650/720 in NEET',
    avatar: 'AP',
    color: 'bg-purple-600',
    text: '"The NEET batch was structured perfectly. Mock tests, detailed feedback, and the support system at Tambat Classes made me confident. I scored 650 in NEET!"',
  },
];

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen  flex flex-col bg-white" style={{ fontFamily: "'Inter', sans-serif" }}>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <a href="#home" className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-black text-lg shadow-lg">
                TC
              </div>
              <span className="text-xl font-black text-gray-900 tracking-tight">
                Tambat <span className="text-brand-600">Classes</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-1">
              {['Home','Courses','About','Testimonials','Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 rounded-lg text-gray-600 hover:text-brand-600 hover:bg-brand-50 font-medium transition-all text-sm"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <a href="#enroll" className="px-6 py-2.5 rounded-full bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/30 transition-all active:scale-95">
                Enroll Now →
              </a>
            </div>

            {/* Mobile hamburger */}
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

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              {['Home','Courses','About','Testimonials','Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 text-gray-600 hover:text-brand-600 hover:bg-brand-50 font-medium rounded-lg transition-all"
                >
                  {item}
                </a>
              ))}
              <a href="#enroll" className="block mt-3 mx-4 px-6 py-3 rounded-full bg-brand-600 text-white font-semibold text-center hover:bg-brand-700 transition-all">
                Enroll Now
              </a>
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow">

        {/* ── HERO ── */}
        <section id="home" className="relative pt-20 pb-24 lg:pt-8 lg:pb-36 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1100px] h-[650px] opacity-25 bg-gradient-to-b from-brand-100 via-red-50 to-transparent rounded-[100%] blur-3xl pointer-events-none -z-10" />
          <div className="absolute bottom-0 right-0 w-80 h-80 opacity-10 bg-brand-300 rounded-full blur-3xl -z-10" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

              {/* Text */}
              <div className="text-center lg:text-left">
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-brand-50 text-brand-700 text-sm font-semibold mb-6 border border-brand-100">
                  <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                  Admissions Open for 2026–2027
                </span>

                <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-gray-900 tracking-tight leading-[1.05] mb-6">
                  Empowering<br />
                  Students to{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-brand-700">
                    Achieve Excellence
                  </span>
                </h1>

                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Join Tambat Coaching Classes — where expert guidance, rigorous practice, and personal attention combine to create top scorers year after year.
                </p>

                <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 mb-12">
                  <a href="#courses" className="px-8 py-4 rounded-full bg-brand-600 text-white font-bold text-base hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/25 transition-all active:scale-95 flex items-center justify-center gap-2 group">
                    Explore Courses
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </a>
                  <a href="#about" className="px-8 py-4 rounded-full bg-white text-gray-700 font-bold text-base border-2 border-gray-200 hover:border-brand-500 hover:text-brand-600 transition-all active:scale-95 flex items-center justify-center">
                    Learn More
                  </a>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 pt-8 border-t border-gray-100 text-left">
                  {[
                    { val: '15+', label: 'Years Exp.' },
                    { val: '5k+', label: 'Students' },
                    { val: '99%', label: 'Success' },
                    { val: 'Top 10', label: 'Rankers' },
                  ].map(({ val, label }) => (
                    <div key={label}>
                      <div className="text-2xl lg:text-3xl font-black text-gray-900">{val}</div>
                      <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero Image */}
              <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
                {/* Glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-500 to-brand-300 rounded-[2.5rem] blur-xl opacity-20" />
                {/* Floating badge */}
                <div className="absolute -top-4 -right-4 z-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-gray-100">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">99% Success Rate</div>
                    <div className="text-xs text-gray-500">Last 5 years</div>
                  </div>
                </div>
                {/* Floating badge 2 */}
                <div className="absolute -bottom-4 -left-4 z-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-gray-100">
                  <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center text-brand-700 font-black text-sm">
                    🏆
                  </div>
                  <div>
                    <div className="text-xs font-bold text-gray-900">Top 10 Rankers</div>
                    <div className="text-xs text-gray-500">Every year</div>
                  </div>
                </div>

                <img
                  src="/hero.png"
                  alt="Students studying at Tambat Classes"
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
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">The Tambat Advantage</h2>
              <p className="mt-4 text-gray-500 max-w-2xl mx-auto">Three pillars that set us apart from every other coaching institute in the city.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { img: '/feature1.png', title: 'Expert Faculty', desc: 'Learn from highly qualified and experienced teachers dedicated to making complex concepts easy to understand and retain.' },
                { img: '/feature2.png', title: 'Proven Results', desc: 'Consistent track record of top rankers in board exams and competitive entrance tests. Our results speak for themselves.' },
                { img: '/feature3.png', title: 'Interactive Learning', desc: 'Modern teaching methods with tablets, smart boards, mock tests, and personal attention to ensure no student is left behind.' },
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

        {/* ── COURSES ── */}
        <section id="courses" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">What We Offer</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">Our Courses</h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">Carefully structured programs designed to help every student reach their maximum potential.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {courses.map((course) => (
                <div key={course.id} className="relative bg-white border-2 border-gray-100 rounded-3xl p-8 hover:border-brand-200 hover:shadow-xl transition-all duration-300 flex flex-col group">
                  {/* Tag */}
                  <span className={`absolute top-6 right-6 text-xs font-bold px-3 py-1 rounded-full ${course.tagColor}`}>
                    {course.tag}
                  </span>
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mb-6 group-hover:bg-brand-600 transition-colors">
                    <svg className="w-7 h-7 text-brand-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-black text-gray-900 mb-3 pr-16">{course.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6">{course.description}</p>
                  <ul className="space-y-2 mb-8 flex-grow">
                    {course.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">Fees</div>
                      <div className="text-xl font-black text-gray-900">{course.fee}</div>
                    </div>
                    <a href="#enroll" className="px-5 py-2.5 rounded-full bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700 transition-all active:scale-95">
                      Enroll →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-brand-200 to-red-100 rounded-[2.5rem] blur-xl opacity-40" />
                <img
                  src="/about.png"
                  alt="Our modern classroom"
                  className="relative w-full rounded-[2rem] shadow-2xl border-4 border-white object-cover"
                />
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100 max-w-[200px]">
                  <div className="text-3xl font-black text-brand-600">15+</div>
                  <div className="text-sm font-semibold text-gray-700 leading-tight mt-1">Years of Educational Excellence</div>
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="text-xs text-brand-600 font-black tracking-widest uppercase">About Us</span>
                <h2 className="mt-2 text-4xl font-black text-gray-900 tracking-tight mb-6">
                  More Than a Coaching Class —<br />
                  <span className="text-brand-600">A Launchpad for Dreams</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Founded over 15 years ago, Tambat Coaching Classes has been the go-to destination for students seeking academic excellence. We believe every student has the potential to excel — our job is to unlock it.
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  Our state-of-the-art classrooms, dedicated faculty, and proven curriculum create an environment where learning is engaging, effective, and enjoyable. We don't just prepare students for exams; we prepare them for life.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: '🎯', title: 'Goal-Oriented', desc: 'Every session is focused on measurable outcomes and student progress.' },
                    { icon: '👨‍🏫', title: 'Experienced Faculty', desc: 'All teachers have 5+ years of specialized teaching experience.' },
                    { icon: '📊', title: 'Progress Tracking', desc: 'Regular assessments and parent-teacher meetings to track growth.' },
                    { icon: '🏆', title: 'Award Winning', desc: 'Recognized as one of the best coaching institutes in the region.' },
                  ].map(({ icon, title, desc }) => (
                    <div key={title} className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-brand-100 hover:shadow-md transition-all">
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
        <section id="testimonials" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Student Stories</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">What Our Students Say</h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">Real stories from real students who transformed their academic futures with Tambat Classes.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map(({ name, score, avatar, color, text }) => (
                <div key={name} className="relative bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  {/* Quote icon */}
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
                    {/* Stars */}
                    <div className="ml-auto flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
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
          {/* Glow orbs */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-brand-500 rounded-full opacity-10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-300 rounded-full opacity-10 blur-3xl" />

          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="inline-block text-xs text-brand-200 font-black tracking-widest uppercase mb-4">Limited Seats Available</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
              Ready to Start Your <br />
              Journey to Success?
            </h2>
            <p className="text-brand-100 text-lg mb-10 max-w-2xl mx-auto">
              Enrollments for the upcoming batch are closing soon. Secure your seat today and take the first step toward the future you deserve.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#contact" className="px-8 py-4 rounded-full bg-white text-brand-700 font-black text-lg hover:bg-brand-50 hover:shadow-2xl transition-all active:scale-95">
                Enroll for 2026 Batch →
              </a>
              <a href="#courses" className="px-8 py-4 rounded-full bg-transparent text-white font-black text-lg border-2 border-white/30 hover:border-white/70 hover:bg-white/10 transition-all active:scale-95">
                View Courses
              </a>
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-24 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs text-brand-600 font-black tracking-widest uppercase">Get In Touch</span>
              <h2 className="mt-2 text-4xl font-black tracking-tight text-gray-900">Contact Us</h2>
              <p className="mt-4 text-gray-500 max-w-xl mx-auto">Have questions? We'd love to help. Reach out to us through any of the channels below.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { icon: '📍', title: 'Visit Us', lines: ['123 Education Lane,', 'Learning City, 400001'] },
                { icon: '📞', title: 'Call Us', lines: ['+91 98765 43210', 'Mon–Sat, 8am–8pm'] },
                { icon: '✉️', title: 'Email Us', lines: ['info@tambatclasses.com', 'We reply within 24 hours'] },
              ].map(({ icon, title, lines }) => (
                <div key={title} className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-100 transition-all">
                  <div className="text-4xl mb-4">{icon}</div>
                  <h3 className="font-black text-gray-900 mb-2">{title}</h3>
                  {lines.map((l) => <p key={l} className="text-gray-500 text-sm">{l}</p>)}
                </div>
              ))}
            </div>
            {/* Contact Form */}
            <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-10">
              <h3 className="text-2xl font-black text-gray-900 mb-8 text-center">Send us a Message</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                    <input type="text" placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm transition-all" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Course Interested In</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm bg-white transition-all">
                    <option value="">Select a course…</option>
                    <option>Science & Maths (8th–10th)</option>
                    <option>JEE Foundation (9th–10th)</option>
                    <option>NEET Preparation (11th–12th)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea rows={4} placeholder="Any questions or specific requirements…" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm resize-none transition-all" />
                </div>
                <button type="submit" className="w-full py-4 rounded-xl bg-brand-600 text-white font-black text-base hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25 transition-all active:scale-[0.98]">
                  Send Message →
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white font-black text-sm">TC</div>
                <span className="text-xl font-black tracking-tight">Tambat Classes</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
                Guiding students towards a brighter future with quality education, expert mentoring, and unwavering support.
              </p>
              {/* Socials */}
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
                {['Home', 'Courses', 'About', 'Testimonials', 'Contact'].map((l) => (
                  <li key={l}><a href={`#${l.toLowerCase()}`} className="text-gray-400 hover:text-brand-400 transition-colors text-sm">{l}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-black mb-5 text-sm uppercase tracking-wider text-gray-300">Contact</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li>📍 123 Education Lane, Learning City, 400001</li>
                <li>📞 +91 98765 43210</li>
                <li>✉️ info@tambatclasses.com</li>
                <li>🕐 Mon–Sat: 8am – 8pm</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
            <p>© {new Date().getFullYear()} Tambat Coaching Classes. All rights reserved. Built with ❤️ for our students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
