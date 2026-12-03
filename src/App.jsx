import React, { useState, useEffect, useRef } from 'react';
import { initialPortfolioData } from './data/portfolioData';
import CursorBlob from './components/CursorBlob';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import CaseStudies from './components/CaseStudies';
import About from './components/About';
import DesignProcess from './components/DesignProcess';
import SkillsTools from './components/SkillsTools';
import Experience from './components/Experience';
import LeadershipVolunteer from './components/LeadershipVolunteer';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import CaseStudyModal from './components/CaseStudyModal';

export default function App() {
  const [data, setData] = useState(initialPortfolioData);
  const [theme, setTheme] = useState('dark');
  const [selectedCaseStudy, setSelectedCaseStudyState] = useState(null);
  const hasLoadedPrefs = useRef(false);

  // Restore saved client preferences after hydration so initial client render matches SSR HTML
  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const saved = window.localStorage.getItem('ashdeep_portfolio_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          setData({
            ...initialPortfolioData,
            ...parsed,
            personalInfo: { ...initialPortfolioData.personalInfo, ...(parsed.personalInfo || {}) },
            skills: { ...initialPortfolioData.skills, ...(parsed.skills || {}) },
            caseStudies: parsed.caseStudies?.length
              ? [
                  ...parsed.caseStudies.map((savedCs) =>
                    savedCs.id === 'the-dynasty-shop' ||
                    savedCs.id === 'sharrae-lyon' ||
                    savedCs.id === 'nmcd-internship'
                      ? initialPortfolioData.caseStudies.find((cs) => cs.id === savedCs.id) || savedCs
                      : savedCs
                  ),
                  ...initialPortfolioData.caseStudies.filter(
                    (cs) => !parsed.caseStudies.some((savedCs) => savedCs.id === cs.id)
                  ),
                ]
              : initialPortfolioData.caseStudies,
            experience: parsed.experience?.length ? parsed.experience : initialPortfolioData.experience,
            leadershipExperience: parsed.leadershipExperience?.length ? parsed.leadershipExperience : initialPortfolioData.leadershipExperience,
            education: parsed.education?.length ? parsed.education : initialPortfolioData.education,
            honorsAndCertifications: parsed.honorsAndCertifications?.length ? parsed.honorsAndCertifications : initialPortfolioData.honorsAndCertifications,
            marqueeSkills: parsed.marqueeSkills?.length ? parsed.marqueeSkills : initialPortfolioData.marqueeSkills,
            aboutBio: parsed.aboutBio?.length ? parsed.aboutBio : initialPortfolioData.aboutBio,
            hobbies: parsed.hobbies?.length ? parsed.hobbies : initialPortfolioData.hobbies,
            educationList: parsed.educationList?.length ? parsed.educationList : initialPortfolioData.educationList,
            testimonials: parsed.testimonials?.length ? parsed.testimonials : initialPortfolioData.testimonials,
            designProcess: parsed.designProcess?.length ? parsed.designProcess : initialPortfolioData.designProcess,
          });
        }
      }
    } catch {}

    try {
      const savedTheme = window.localStorage.getItem('ashdeep_portfolio_theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
      }
    } catch {}

    hasLoadedPrefs.current = true;
  }, []);

  // 1. URL Deep-Linking & Routable Modal Architecture
  const handleSelectCaseStudy = (caseStudy, shouldPushState = true) => {
    setSelectedCaseStudyState(caseStudy);
    if (shouldPushState && typeof window !== 'undefined') {
      if (caseStudy) {
        const url = new URL(window.location);
        url.searchParams.set('project', caseStudy.id);
        window.history.pushState({ projectId: caseStudy.id }, '', url);
      } else {
        const url = new URL(window.location);
        url.searchParams.delete('project');
        window.history.pushState({}, '', url);
      }
    }
  };

  // Auto-open case study if direct URL project parameter is present
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('project');
    if (projectId) {
      const found = data.caseStudies?.find(cs => cs.id === projectId);
      if (found) {
        setSelectedCaseStudyState(found);
      }
    }

    const handlePopState = () => {
      const currentParams = new URLSearchParams(window.location.search);
      const currentProjectId = currentParams.get('project');
      if (currentProjectId) {
        const found = data.caseStudies?.find(cs => cs.id === currentProjectId);
        setSelectedCaseStudyState(found || null);
      } else {
        setSelectedCaseStudyState(null);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [data]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('data-theme', theme);
    if (hasLoadedPrefs.current && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('ashdeep_portfolio_theme', theme);
      } catch {}
    }
  }, [theme]);

  // Keep document title and meta description in sync when a case study modal is open
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const defaultTitle = 'Ashdeep Designs — UX Designer & Computer Programmer';
    const defaultDescription =
      'Personal Portfolio & UX Case Studies for Ashdeep Kaur Sehmbi. UX Designer & Computer Programmer based in Toronto.';

    const title = selectedCaseStudy
      ? selectedCaseStudy.id === 'botanicus-art-ensemble'
        ? 'Botanicus Case Study — Art You Walk With | Ashdeep Designs'
        : selectedCaseStudy.id === 'the-dynasty-shop'
          ? 'Dynasty Shop Case Study | Ashdeep Designs'
          : selectedCaseStudy.id === 'sharrae-lyon'
            ? 'Story as Medicine Case Study — Sharrae Lyon | Ashdeep Designs'
            : selectedCaseStudy.id === 'nmcd-internship'
              ? 'NMCD Internship Case Study | Ashdeep Designs'
              : `${selectedCaseStudy.title} | Ashdeep Designs`
      : defaultTitle;
    const description = selectedCaseStudy
      ? selectedCaseStudy.summary || selectedCaseStudy.desc || defaultDescription
      : defaultDescription;

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [selectedCaseStudy]);

  // Scroll reveal IntersectionObserver
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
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
      />

      <main>
        {/* 1. Hero Entrance */}
        <Hero data={data} />
        {data?.marqueeSkills && <Marquee skills={data.marqueeSkills} />}
        
        {/* 2. Selected Work / Case Studies */}
        <CaseStudies data={data} onSelectCaseStudy={(cs) => handleSelectCaseStudy(cs, true)} />

        {/* 3. About, Methodology, Skills & Experience Flow */}
        <About data={data} />
        {data?.designProcess && <DesignProcess data={data} />}
        {data?.skills && <SkillsTools data={data} />}
        <Experience data={data} />
        <LeadershipVolunteer data={data} />

        {/* 4. Testimonials */}
        {data?.testimonials && <Testimonials data={data} />}

        {/* 5. Contact */}
        <Contact data={data} />
      </main>

      {/* Routable Case Study Deep-Dive Modal */}
      {selectedCaseStudy && (
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => handleSelectCaseStudy(null, true)}
          onSelectProjectId={(projectId) => {
            const target = data.caseStudies?.find((cs) => cs.id === projectId);
            if (target) {
              handleSelectCaseStudy(target, true);
            }
          }}
        />
      )}
    </div>
  );
}
