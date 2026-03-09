'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '@/lib/store';
import { MOCK_GOVT_VACANCIES, MOCK_PRIVATE_JOBS, MOCK_GOVT_EXAMS, EXAM_CATEGORIES, PLATFORM_STATS, TESTIMONIALS } from '@/lib/data';
import { formatSalary, formatSalaryRange, daysRemaining, formatDate, formatCount, truncate, getStatusInfo } from '@/lib/utils';
import {
  Search, ArrowRight, TrendingUp, Users, Building2, BookOpen, Star,
  Clock, MapPin, Briefcase, GraduationCap, ChevronRight, Zap,
  Shield, Bell, Bot, Download, Calendar, Award, CheckCircle2, Sparkles,
  Image as ImageIcon, Calculator, IndianRupee
} from 'lucide-react';

export default function HomePage() {
  const { language, searchQuery, setSearchQuery } = useStore();
  const [animatedStats, setAnimatedStats] = useState({
    vacancies: 0, exams: 0, users: 0, companies: 0
  });

  // Animate stats on mount
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const ease = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setAnimatedStats({
        vacancies: Math.round(PLATFORM_STATS.totalVacancies * ease),
        exams: Math.round(PLATFORM_STATS.activeExams * ease),
        users: Math.round(PLATFORM_STATS.registeredUsers * ease),
        companies: Math.round(PLATFORM_STATS.companies * ease),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="home-page">
      {/* ═══ HERO SECTION ═══ */}
      <section className="hero gradient-hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} />
              <span>{language === 'hi' ? '🇮🇳 भारत का #1 करियर प्लेटफॉर्म' : '🇮🇳 India\'s #1 Career Platform'}</span>
            </div>
            <h1 className="hero-title">
              {language === 'hi' ? (
                <>सरकारी से प्राइवेट तक —<br /><span className="hero-highlight">अपनी नौकरी यहाँ ढूंढो</span></>
              ) : (
                <>Govt to Private —<br /><span className="hero-highlight">Find Your Dream Job Here</span></>
              )}
            </h1>
            <p className="hero-subtitle">
              {language === 'hi'
                ? 'AI-powered करियर गाइडेंस • एग्जाम अपडेट्स • जॉब अलर्ट्स • तैयारी के टूल्स'
                : 'AI-powered career guidance • Exam updates • Job alerts • Preparation tools'
              }
            </p>

            {/* Hero Search */}
            <div className="hero-search-container">
              <div className="hero-search">
                <Search size={22} className="hero-search-icon" />
                <input
                  type="text"
                  placeholder={language === 'hi' ? 'वैकेंसी, एग्जाम, कंपनी खोजें...' : 'Search vacancies, exams, companies...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="hero-search-input"
                />
                <button className="btn btn-secondary">
                  {language === 'hi' ? 'खोजें' : 'Search'}
                </button>
              </div>
              <div className="hero-quick-filters">
                <Link href="/govt-jobs" className="hero-chip govt">
                  <Building2 size={14} /> {language === 'hi' ? 'सरकारी नौकरी' : 'Govt Jobs'}
                </Link>
                <Link href="/private-jobs" className="hero-chip private">
                  <Briefcase size={14} /> {language === 'hi' ? 'प्राइवेट जॉब' : 'Private Jobs'}
                </Link>
                <Link href="/private-jobs?industry=IT" className="hero-chip">
                  💻 IT Jobs
                </Link>
                <Link href="/exams?category=banking" className="hero-chip">
                  🏦 Banking
                </Link>
                <Link href="/exams?category=railway" className="hero-chip">
                  🚂 Railway
                </Link>
              </div>
            </div>

            {/* Live Counter */}
            <div className="hero-live">
              <span className="live-dot"></span>
              <span>
                {language === 'hi'
                  ? `आज की नई वैकेंसी: ${PLATFORM_STATS.todayNewVacancies}`
                  : `Today's new vacancies: ${PLATFORM_STATS.todayNewVacancies}`
                }
              </span>
            </div>
          </div>
        </div>
        <div className="hero-wave">
          <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
            <path fill="#F8F9FA" d="M0,80 C240,120 480,40 720,80 C960,120 1200,40 1440,80 L1440,120 L0,120 Z" />
          </svg>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <Briefcase size={24} className="stat-icon" />
              <div>
                <span className="stat-number">{formatCount(animatedStats.vacancies)}</span>
                <span className="stat-label">{language === 'hi' ? 'कुल वैकेंसी' : 'Total Vacancies'}</span>
              </div>
            </div>
            <div className="stat-item">
              <BookOpen size={24} className="stat-icon" />
              <div>
                <span className="stat-number">{animatedStats.exams}</span>
                <span className="stat-label">{language === 'hi' ? 'चालू परीक्षाएं' : 'Active Exams'}</span>
              </div>
            </div>
            <div className="stat-item">
              <Users size={24} className="stat-icon" />
              <div>
                <span className="stat-number">{formatCount(animatedStats.users)}</span>
                <span className="stat-label">{language === 'hi' ? 'रजिस्टर्ड यूज़र्स' : 'Registered Users'}</span>
              </div>
            </div>
            <div className="stat-item">
              <Building2 size={24} className="stat-icon" />
              <div>
                <span className="stat-number">{formatCount(animatedStats.companies)}</span>
                <span className="stat-label">{language === 'hi' ? 'कंपनियाँ' : 'Companies'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURED GOVT VACANCIES ═══ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                <Building2 size={24} style={{ color: 'var(--success)' }} />
                {language === 'hi' ? '🏛️ ताज़ा सरकारी वैकेंसी' : '🏛️ Latest Govt. Vacancies'}
              </h2>
              <p className="section-subtitle">
                {language === 'hi' ? 'अभी आवेदन करें — आखिरी तारीख जल्दी आ रही है!' : 'Apply now — deadlines approaching fast!'}
              </p>
            </div>
            <Link href="/govt-jobs" className="btn btn-outline btn-sm">
              {language === 'hi' ? 'सभी देखें' : 'View All'} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="vacancy-grid">
            {MOCK_GOVT_VACANCIES.map((vacancy) => {
              const days = daysRemaining(vacancy.applyEndDate);
              const statusInfo = getStatusInfo(vacancy.status);
              return (
                <Link href={`/govt-jobs/${vacancy.slug}`} key={vacancy.id} className="vacancy-card card">
                  <div className="card-body">
                    <div className="vc-top">
                      <span className={`badge ${statusInfo.class}`}>{language === 'hi' ? statusInfo.labelHi : statusInfo.label}</span>
                      {vacancy.isFeatured && <span className="badge badge-featured">⭐ Featured</span>}
                    </div>
                    <h3 className="vc-title">{truncate(vacancy.title, 80)}</h3>
                    <p className="vc-dept">{vacancy.department}</p>
                    <div className="vc-details">
                      <span className="vc-detail">
                        <Users size={14} />
                        <strong>{vacancy.totalVacancies?.toLocaleString('en-IN')}</strong> {language === 'hi' ? 'पद' : 'Posts'}
                      </span>
                      <span className="vc-detail">
                        <GraduationCap size={14} />
                        {vacancy.minEducation === 'graduation' ? (language === 'hi' ? 'स्नातक' : 'Graduation') : vacancy.minEducation === 'twelfth' ? '12th Pass' : vacancy.minEducation}
                      </span>
                      <span className="vc-detail">
                        <MapPin size={14} />
                        {vacancy.state || (language === 'hi' ? 'अखिल भारतीय' : 'All India')}
                      </span>
                    </div>
                    <div className="vc-salary">
                      {formatSalaryRange(vacancy.payScaleMin, vacancy.payScaleMax)}
                    </div>
                    <div className="vc-footer">
                      <div className={`vc-deadline ${days !== null && days <= 7 ? 'urgent' : ''}`}>
                        <Clock size={14} />
                        {days !== null && days > 0
                          ? (language === 'hi' ? `${days} दिन बाकी` : `${days} days left`)
                          : (language === 'hi' ? 'आखिरी तारीख बीत गई' : 'Deadline passed')
                        }
                      </div>
                      <span className="vc-date">
                        {language === 'hi' ? 'अंतिम तिथि:' : 'Last Date:'} {formatDate(vacancy.applyEndDate)}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ EXAM CATEGORIES ═══ */}
      <section className="section exam-cats-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {language === 'hi' ? '📚 एग्जाम केटेगरी' : '📚 Exam Categories'}
              </h2>
              <p className="section-subtitle">
                {language === 'hi' ? 'अपनी पसंद की परीक्षा ढूंढें और तैयारी शुरू करें' : 'Find your preferred exam and start preparing'}
              </p>
            </div>
          </div>
          <div className="exam-cats-grid">
            {EXAM_CATEGORIES.map((cat) => (
              <Link href={`/exams?category=${cat.id}`} key={cat.id} className="exam-cat-card card">
                <div className="card-body">
                  <span className="exam-cat-icon">{cat.icon}</span>
                  <h4 className="exam-cat-name">{cat.name}</h4>
                  <span className="exam-cat-hi">{cat.nameHi}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURED PRIVATE JOBS ═══ */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">
                {language === 'hi' ? '💼 टॉप प्राइवेट जॉब्स' : '💼 Top Private Jobs'}
              </h2>
              <p className="section-subtitle">
                {language === 'hi' ? 'IT, बैंकिंग, हेल्थकेयर — टॉप कंपनियों से' : 'IT, Banking, Healthcare — from top companies'}
              </p>
            </div>
            <Link href="/private-jobs" className="btn btn-outline btn-sm">
              {language === 'hi' ? 'सभी देखें' : 'View All'} <ArrowRight size={16} />
            </Link>
          </div>
          <div className="jobs-grid">
            {MOCK_PRIVATE_JOBS.map((job) => (
              <Link href={`/private-jobs/${job.slug}`} key={job.id} className="job-card card">
                <div className="card-body">
                  <div className="jc-top">
                    <div className="jc-company-logo">
                      {job.companyName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="jc-title">{job.title}</h4>
                      <p className="jc-company">{job.companyName}</p>
                    </div>
                  </div>
                  <div className="jc-details">
                    <span className="jc-detail"><MapPin size={13} /> {job.city}</span>
                    <span className="jc-detail"><Briefcase size={13} /> {job.experienceMin === 0 ? 'Fresher' : `${job.experienceMin}-${job.experienceMax} yrs`}</span>
                    <span className="jc-detail badge-private" style={{ padding: '2px 8px', fontSize: '0.7rem' }}>
                      {job.workMode === 'remote' ? '🏠 Remote' : job.workMode === 'hybrid' ? '🔄 Hybrid' : '🏢 Onsite'}
                    </span>
                  </div>
                  <p className="jc-salary">{formatSalaryRange(job.salaryMin, job.salaryMax)}</p>
                  <div className="jc-skills">
                    {job.skillsRequired.slice(0, 3).map((skill) => (
                      <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                    {job.skillsRequired.length > 3 && <span className="skill-tag more">+{job.skillsRequired.length - 3}</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AI CAREER MATCH CTA ═══ */}
      <section className="section cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">
                {language === 'hi' ? '🤖 अपना करियर पथ ढूंढो' : '🤖 Find Your Career Path'}
              </h2>
              <p className="cta-desc">
                {language === 'hi'
                  ? 'AI-powered टूल आपकी प्रोफाइल के हिसाब से best सरकारी और प्राइवेट जॉब बताएगा'
                  : 'Our AI-powered tool will recommend the best govt and private jobs based on your profile'
                }
              </p>
              <Link href="/career-guide" className="btn btn-secondary btn-lg">
                {language === 'hi' ? 'अभी शुरू करें' : 'Get Started'} <ArrowRight size={18} />
              </Link>
            </div>
            <div className="cta-features">
              <div className="cta-feature"><CheckCircle2 size={18} /> <span>{language === 'hi' ? 'AI Match Score (%)' : 'AI Match Score (%)'}</span></div>
              <div className="cta-feature"><CheckCircle2 size={18} /> <span>{language === 'hi' ? 'करियर रोडमैप' : 'Career Roadmap'}</span></div>
              <div className="cta-feature"><CheckCircle2 size={18} /> <span>{language === 'hi' ? 'अगले कदम' : 'Next Steps'}</span></div>
              <div className="cta-feature"><CheckCircle2 size={18} /> <span>{language === 'hi' ? '100% फ्री' : '100% Free'}</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ HOW IT WORKS ═══ */}
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>
            {language === 'hi' ? '🎯 कैसे काम करता है?' : '🎯 How It Works'}
          </h2>
          <div className="steps-grid">
            {[
              { icon: '🔍', num: 1, title: language === 'hi' ? 'प्रोफाइल बनाएं' : 'Create Profile', desc: language === 'hi' ? 'अपनी शिक्षा, स्किल्स और पसंद बताएं' : 'Share your education, skills & preferences' },
              { icon: '🤖', num: 2, title: language === 'hi' ? 'AI रेकमेंडेशन' : 'AI Recommendations', desc: language === 'hi' ? 'AI आपके लिए best जॉब/एग्जाम ढूंढेगा' : 'AI finds the best jobs & exams for you' },
              { icon: '🔔', num: 3, title: language === 'hi' ? 'अलर्ट पाएं' : 'Get Alerts', desc: language === 'hi' ? 'नई वैकेंसी और last date की notification' : 'Get notified about new vacancies & deadlines' },
              { icon: '🎉', num: 4, title: language === 'hi' ? 'सफलता पाएं' : 'Achieve Success', desc: language === 'hi' ? 'तैयारी करें, आवेदन करें, सफल हों!' : 'Prepare, apply, and succeed!' },
            ].map((step) => (
              <div key={step.num} className="step-card card">
                <div className="card-body" style={{ textAlign: 'center' }}>
                  <span className="step-icon">{step.icon}</span>
                  <span className="step-num">Step {step.num}</span>
                  <h4>{step.title}</h4>
                  <p className="step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ SMART TOOLS SECTION ═══ */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 className="section-title" style={{ justifyContent: 'center' }}>
            🛠️ {language === 'hi' ? 'स्मार्ट करियर टूल्स' : 'Smart Career Tools'}
          </h2>
          <p className="section-subtitle">
            {language === 'hi' ? 'फॉर्म भरने और एग्जाम प्लानिंग को आसान बनाएं' : 'Make form filling and exam planning easy with our free utilities'}
          </p>
        </div>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
            {[
              { icon: <Clock size={24} />, title: language === 'hi' ? 'आयु कैलकुलेटर' : 'Age Calculator', href: '/age-calculator', color: '#5E35B1' },
              { icon: <ImageIcon size={24} />, title: language === 'hi' ? 'फोटो रिसाइज़र' : 'Photo Resizer', href: '/photo-resizer', color: '#1E88E5' },
              { icon: <IndianRupee size={24} />, title: language === 'hi' ? 'सैलरी कैलकुलेटर' : 'Salary Calculator', href: '/salary-calculator', color: '#43A047' },
              { icon: <CheckCircle2 size={24} />, title: language === 'hi' ? 'योग्यता जाँच' : 'Eligibility Check', href: '/eligibility-checker', color: '#FB8C00' },
            ].map((tool, idx) => (
              <Link href={tool.href} key={idx} className="card tool-card-home" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-body" style={{ textAlign: 'center', padding: '30px 20px' }}>
                  <div style={{ width: 48, height: 48, borderRadius: '12px', background: `${tool.color}10`, color: tool.color, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    {tool.icon}
                  </div>
                  <h4 style={{ marginBottom: 8 }}>{tool.title}</h4>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', opacity: 0.8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                    {language === 'hi' ? 'अभी उपयोग करें' : 'Try Now'} <ChevronRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 30 }}>
            <Link href="/tools" className="btn btn-outline">
              {language === 'hi' ? 'सभी टूल्स देखें' : 'View All Tools'} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '40px' }}>
            {language === 'hi' ? '⭐ सफलता की कहानियाँ' : '⭐ Success Stories'}
          </h2>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial-card card">
                <div className="card-body">
                  <div className="tc-stars">
                    {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} fill="var(--secondary)" color="var(--secondary)" />)}
                  </div>
                  <p className="tc-text hindi-text">"{t.text}"</p>
                  <div className="tc-author">
                    <div className="tc-avatar">{t.name.charAt(0)}</div>
                    <div>
                      <strong>{t.name}</strong>
                      <p className="tc-role">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        /* HERO */
        .hero { position: relative; padding: 60px 0 100px; color: white; overflow: hidden; }
        .hero-content { max-width: 750px; margin: 0 auto; text-align: center; }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.2);
          padding: 6px 16px; border-radius: 99px; font-size: 0.8rem; margin-bottom: 20px;
        }
        .hero-title {
          font-family: var(--font-display); font-size: 3rem; font-weight: 800;
          line-height: 1.15; margin-bottom: 16px; color: white;
        }
        .hero-highlight {
          background: linear-gradient(135deg, var(--secondary), var(--secondary-light));
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }
        .hero-subtitle { font-size: 1.05rem; opacity: 0.85; margin-bottom: 32px; }
        .hero-search-container { max-width: 600px; margin: 0 auto; }
        .hero-search {
          display: flex; align-items: center; gap: 8px;
          background: white; border-radius: var(--radius-full);
          padding: 6px 6px 6px 18px; box-shadow: var(--shadow-lg);
        }
        .hero-search-icon { color: var(--text-muted); flex-shrink: 0; }
        .hero-search-input {
          flex: 1; border: none; outline: none; font-size: 1rem;
          font-family: var(--font-body); color: var(--text-primary); background: none;
        }
        .hero-quick-filters { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 16px; }
        .hero-chip {
          display: inline-flex; align-items: center; gap: 5px;
          padding: 6px 14px; border-radius: 99px; font-size: 0.8rem; font-weight: 500;
          background: rgba(255,255,255,0.12); color: white;
          border: 1px solid rgba(255,255,255,0.25);
          text-decoration: none; transition: all 0.2s;
        }
        .hero-chip:hover { background: rgba(255,255,255,0.25); }
        .hero-chip.govt { border-color: rgba(46,125,50,0.5); }
        .hero-chip.private { border-color: rgba(21,101,192,0.5); }
        .hero-live {
          display: inline-flex; align-items: center; gap: 8px;
          margin-top: 24px; font-size: 0.85rem; opacity: 0.9;
        }
        .live-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: #69F0AE; display: inline-block;
          animation: livePulse 1.5s ease infinite;
        }
        @keyframes livePulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        .hero-wave { position: absolute; bottom: -1px; left: 0; right: 0; }
        .hero-wave svg { display: block; width: 100%; }

        /* STATS */
        .stats-bar { padding: 20px 0; margin-top: -20px; position: relative; z-index: 2; }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .stat-item {
          display: flex; align-items: center; gap: 14px;
          background: white; padding: 20px; border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm); border: 1px solid var(--border-light);
        }
        .stat-icon { color: var(--primary); }
        .stat-label { font-size: 0.8rem; color: var(--text-secondary); display: block; }

        /* SECTIONS */
        .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 28px; }
        .section-title {
          display: flex; align-items: center; gap: 10px;
          font-family: var(--font-display); font-size: 1.6rem; margin-bottom: 4px;
        }
        .section-subtitle { color: var(--text-secondary); font-size: 0.9rem; }

        /* VACANCY CARDS */
        .vacancy-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .vacancy-card { text-decoration: none; color: inherit; }
        .vc-top { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
        .vc-title { font-family: var(--font-display); font-size: 1rem; font-weight: 700; margin-bottom: 4px; line-height: 1.3; }
        .vc-dept { font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 12px; }
        .vc-details { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 10px; }
        .vc-detail { display: flex; align-items: center; gap: 4px; font-size: 0.8rem; color: var(--text-secondary); }
        .vc-salary { font-weight: 700; color: var(--success); font-size: 0.95rem; margin-bottom: 12px; }
        .vc-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--border-light); }
        .vc-deadline { display: flex; align-items: center; gap: 4px; font-size: 0.8rem; font-weight: 600; color: var(--text-secondary); }
        .vc-deadline.urgent { color: #D32F2F; animation: pulse-red 1.5s ease infinite; }
        .vc-date { font-size: 0.75rem; color: var(--text-muted); }

        /* EXAM CATEGORIES */
        .exam-cats-section { background: var(--bg-primary); }
        .exam-cats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
        .exam-cat-card { text-decoration: none; color: inherit; text-align: center; cursor: pointer; }
        .exam-cat-icon { font-size: 2.5rem; display: block; margin-bottom: 8px; }
        .exam-cat-name { font-family: var(--font-display); font-size: 1.05rem; font-weight: 700; }
        .exam-cat-hi { font-size: 0.75rem; color: var(--text-muted); font-family: var(--font-hindi); }

        /* PRIVATE JOBS */
        .jobs-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .job-card { text-decoration: none; color: inherit; }
        .jc-top { display: flex; gap: 12px; align-items: flex-start; margin-bottom: 12px; }
        .jc-company-logo {
          width: 44px; height: 44px; border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--primary), var(--private-blue));
          color: white; display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 1.2rem; flex-shrink: 0;
        }
        .jc-title { font-family: var(--font-display); font-size: 0.95rem; font-weight: 700; line-height: 1.3; }
        .jc-company { font-size: 0.8rem; color: var(--text-secondary); }
        .jc-details { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 10px; }
        .jc-detail { display: flex; align-items: center; gap: 4px; font-size: 0.78rem; color: var(--text-secondary); }
        .jc-salary { font-weight: 700; color: var(--private-blue); font-size: 0.9rem; margin-bottom: 10px; }
        .jc-skills { display: flex; flex-wrap: wrap; gap: 4px; }
        .skill-tag {
          padding: 3px 10px; border-radius: 99px; font-size: 0.7rem;
          background: rgba(26,35,126,0.06); color: var(--primary); font-weight: 500;
        }
        .skill-tag.more { background: var(--border-light); color: var(--text-muted); }

        /* CTA */
        .cta-section { padding: 40px 0; }
        .cta-card {
          background: linear-gradient(135deg, var(--primary) 0%, #283593 50%, var(--primary-light) 100%);
          border-radius: var(--radius-xl); padding: 50px; color: white;
          display: flex; justify-content: space-between; align-items: center; gap: 40px;
        }
        .cta-title { font-family: var(--font-display); font-size: 2rem; margin-bottom: 12px; color: white; }
        .cta-desc { font-size: 1rem; opacity: 0.9; margin-bottom: 24px; max-width: 500px; }
        .cta-features { display: flex; flex-direction: column; gap: 12px; }
        .cta-feature { display: flex; align-items: center; gap: 8px; font-size: 0.95rem; }

        /* STEPS */
        .steps-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .step-icon { font-size: 2.5rem; display: block; margin-bottom: 12px; }
        .step-num { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.1em; color: var(--secondary); font-weight: 700; }
        .step-desc { font-size: 0.85rem; color: var(--text-secondary); margin-top: 6px; }

        /* TESTIMONIALS */
        .testimonials-section { background: var(--bg-primary); }
        .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .tc-stars { display: flex; gap: 2px; margin-bottom: 12px; }
        .tc-text { font-size: 0.95rem; line-height: 1.6; margin-bottom: 16px; color: var(--text-secondary); }
        .tc-author { display: flex; gap: 10px; align-items: center; }
        .tc-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white; display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 1rem;
        }
        .tc-role { font-size: 0.75rem; color: var(--text-muted); }
        .tool-card-home { transition: transform 0.2s, box-shadow 0.2s; border: 1px solid var(--border-light); }
        .tool-card-home:hover { transform: translateY(-5px); box-shadow: var(--shadow-md); border-color: var(--primary-light); }

        @media (max-width: 1024px) {
          .vacancy-grid, .jobs-grid, .testimonials-grid { grid-template-columns: repeat(2, 1fr); }
          .exam-cats-grid { grid-template-columns: repeat(4, 1fr); }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .cta-card { flex-direction: column; text-align: center; padding: 40px 30px; }
          .steps-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .hero { padding: 40px 0 80px; }
          .hero-title { font-size: 1.8rem; }
          .vacancy-grid, .jobs-grid, .testimonials-grid { grid-template-columns: 1fr; }
          .exam-cats-grid { grid-template-columns: repeat(2, 1fr); }
          .steps-grid { grid-template-columns: 1fr 1fr; }
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .section-header { flex-direction: column; align-items: flex-start; gap: 12px; }
        }
        @media (max-width: 480px) {
          .hero-title { font-size: 1.5rem; }
          .stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
