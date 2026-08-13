import React, { useState, useEffect } from 'react';
import { initialPortfolioData } from './data/portfolioData';
import CursorBlob from './components/CursorBlob';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import DesignProcess from './components/DesignProcess';
import SkillsTools from './components/SkillsTools';
import Experience from './components/Experience';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import CaseStudyModal from './components/CaseStudyModal';
import CustomizerModal from './components/CustomizerModal';

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('ashdeep_portfolio_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...initialPortfolioData,
            ...parsed,
            personalInfo: { ...initialPortfolioData.personalInfo, ...(parsed.personalInfo || {}) },
            skills: { ...initialPortfolioData.skills, ...(parsed.skills || {}) },
            caseStudies: parsed.caseStudies?.length ? parsed.caseStudies : initialPortfolioData.caseStudies,
            experience: parsed.experience?.length ? parsed.experience : initialPortfolioData.experience,
            education: parsed.education?.length ? parsed.education : initialPortfolioData.education,
            honorsAndCertifications: parsed.honorsAndCertifications?.length ? parsed.honorsAndCertifications : initialPortfolioData.honorsAndCertifications,
            marqueeSkills: parsed.marqueeSkills?.length ? parsed.marqueeSkills : initialPortfolioData.marqueeSkills,
            aboutBio: parsed.aboutBio?.length ? parsed.aboutBio : initialPortfolioData.aboutBio,
            hobbies: parsed.hobbies?.length ? parsed.hobbies : initialPortfolioData.hobbies,
            educationList: parsed.educationList?.length ? parsed.educationList : initialPortfolioData.educationList,
            testimonials: parsed.testimonials?.length ? parsed.testimonials : initialPortfolioData.testimonials,
            designProcess: parsed.designProcess?.length ? parsed.designProcess : initialPortfolioData.designProcess,
          };
        }
      } catch (e) {}
    }
    return initialPortfolioData;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('ashdeep_portfolio_theme') || 'dark';
  });

  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ashdeep_portfolio_theme', theme);
  }, [theme]);

  // Scroll reveal IntersectionObserver
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, [data, theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSaveData = (newData) => {
    setData(newData);
    localStorage.setItem('ashdeep_portfolio_data', JSON.stringify(newData));
  };

  const handleResetData = () => {
    setData(initialPortfolioData);
    localStorage.removeItem('ashdeep_portfolio_data');
  };

  return (
    <div className="app-container" style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Ambient Radial Background Glow */}
      <div className="ambient-glow" />

      {/* Interactive Cursor Follower Blob */}
      <CursorBlob />

      <Navbar
        data={data}
        theme={theme}
        toggleTheme={toggleTheme}
        openCustomizer={() => setCustomizerOpen(true)}
      />

      <main>
        <Hero data={data} />
        {data?.marqueeSkills && <Marquee skills={data.marqueeSkills} />}
        
        {/* About Section Block (Includes Bio, UX Methodology, Skills & Tools, Experience & Honors) */}
        <About data={data} />
        {data?.designProcess && <DesignProcess data={data} />}
        {data?.skills && <SkillsTools data={data} />}
        <Experience data={data} />

        {/* Selected Work / Case Studies */}
        <CaseStudies data={data} onSelectCaseStudy={setSelectedCaseStudy} />

        {/* Testimonials */}
        {data?.testimonials && <Testimonials data={data} />}

        {/* Contact */}
        <Contact data={data} />
      </main>

      {selectedCaseStudy && (
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}

      {customizerOpen && (
        <CustomizerModal
          data={data}
          onSave={handleSaveData}
          onReset={handleResetData}
          onClose={() => setCustomizerOpen(false)}
        />
      )}
    </div>
  );
}
