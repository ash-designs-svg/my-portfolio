import React, { useState, useEffect, useRef } from 'react';
import { initialPortfolioData } from './data/portfolioData';
import CursorBlob from './components/CursorBlob';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import About from './components/About';
import Experience from './components/Experience';
import SkillsTools from './components/SkillsTools';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import CaseStudyModal from './components/CaseStudyModal';
import HobbyLightbox from './components/HobbyLightbox';

export default function App() {
  const [data, setData] = useState(initialPortfolioData);
  const [theme, setTheme] = useState('dark');
  const [selectedCaseStudy, setSelectedCaseStudyState] = useState(null);
  const [activeHobbyIndex, setActiveHobbyIndex] = useState(null);
  const hasLoadedPrefs = useRef(false);
  const backgroundRef = useRef(null);
  const hobbyTriggerRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const prevProjectIdRef = useRef(null);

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
            personalInfo: {
              ...initialPortfolioData.personalInfo,
              ...(parsed.personalInfo || {}),
              headshotUrl: initialPortfolioData.personalInfo.headshotUrl,
              roles: initialPortfolioData.personalInfo.roles,
              email: initialPortfolioData.personalInfo.email,
            },
            skills: { ...initialPortfolioData.skills, ...(parsed.skills || {}) },
            caseStudies: initialPortfolioData.caseStudies,
            milestones: initialPortfolioData.milestones,
            hobbies: initialPortfolioData.hobbies,
            testimonials: initialPortfolioData.testimonials,
            experience: parsed.experience?.length ? parsed.experience : initialPortfolioData.experience,
            leadershipExperience: initialPortfolioData.leadershipExperience,
            education: parsed.education?.length ? parsed.education : initialPortfolioData.education,
            honorsAndCertifications: parsed.honorsAndCertifications?.length ? parsed.honorsAndCertifications : initialPortfolioData.honorsAndCertifications,
            aboutBio: parsed.aboutBio?.length ? parsed.aboutBio : initialPortfolioData.aboutBio,
            educationList: parsed.educationList?.length ? parsed.educationList : initialPortfolioData.educationList,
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

  // Keep inert synced reliably on all background page content while any dialog is open
  useEffect(() => {
    if (backgroundRef.current) {
      backgroundRef.current.inert = Boolean(selectedCaseStudy || activeHobbyIndex !== null);
    }

    if (selectedCaseStudy) {
      prevProjectIdRef.current = selectedCaseStudy.id;
    } else if (prevProjectIdRef.current) {
      const closedId = prevProjectIdRef.current;
      const triggerEl = lastTriggerRef.current;
      prevProjectIdRef.current = null;
      lastTriggerRef.current = null;

      window.requestAnimationFrame(() => {
        if (triggerEl && triggerEl.isConnected && typeof triggerEl.focus === 'function') {
          triggerEl.focus();
        } else {
          document.querySelector(`a.work-link[href="/?project=${closedId}"]`)?.focus();
        }
      });
    }
  }, [selectedCaseStudy, activeHobbyIndex]);

  const handleOpenHobby = (idx, triggerEl = null) => {
    hobbyTriggerRef.current = triggerEl || document.activeElement;
    setActiveHobbyIndex(idx);
  };

  const handleCloseHobby = () => {
    const triggerEl = hobbyTriggerRef.current;
    hobbyTriggerRef.current = null;
    setActiveHobbyIndex(null);
    window.requestAnimationFrame(() => {
      if (triggerEl && triggerEl.isConnected && typeof triggerEl.focus === 'function') {
        triggerEl.focus();
      }
    });
  };

  // 1. URL Deep-Linking & Routable Modal Architecture
  const handleSelectCaseStudy = (caseStudy, shouldPushState = true, triggerEl = null) => {
    if (caseStudy && caseStudy.hidden) {
      return;
    }

    if (caseStudy) {
      const activeEl = triggerEl || (typeof document !== 'undefined' ? document.activeElement : null);
      if (activeEl && activeEl.tagName === 'A') {
        lastTriggerRef.current = activeEl;
      } else if (typeof document !== 'undefined') {
        lastTriggerRef.current = document.querySelector(`a.work-link[href="/?project=${caseStudy.id}"]`);
      }
    }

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

  // Auto-open visible case study if direct URL project parameter is present
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const findVisibleCaseStudy = (projectId) =>
      data.caseStudies?.find((cs) => cs.id === projectId && !cs.hidden) || null;

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('project');
    if (projectId) {
      const found = findVisibleCaseStudy(projectId);
      setSelectedCaseStudyState(found);
    }

    const handlePopState = () => {
      const currentParams = new URLSearchParams(window.location.search);
      const currentProjectId = currentParams.get('project');
      if (currentProjectId) {
        setSelectedCaseStudyState(findVisibleCaseStudy(currentProjectId));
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
    const defaultTitle = 'Ashdeep Kaur Sehmbi | UX Designer, Toronto';
    const defaultDescription =
      'UX designer in Toronto with a programming background. Case studies in accessibility audits and redesigns for real small businesses and non-profits.';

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
      <div
        ref={backgroundRef}
        inert={Boolean(selectedCaseStudy) || undefined}
      >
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
          {/* Hero Entrance */}
          <Hero data={data} />

          {/* 01 / Selected Work */}
          <CaseStudies data={data} onSelectCaseStudy={(cs, triggerEl) => handleSelectCaseStudy(cs, true, triggerEl)} />

          {/* 02 / About */}
          <About data={data} onOpenHobby={handleOpenHobby} />

          {/* 03 / Experience & Leadership */}
          <Experience data={data} />

          {/* 04 / Skills & Toolkit */}
          {data?.skills && <SkillsTools data={data} />}

          {/* 05 / Testimonials */}
          {data?.testimonials && <Testimonials data={data} />}

          {/* 06 / Get in Touch */}
          <Contact data={data} />
        </main>
      </div>

      {/* Hobby Photo Lightbox Modal */}
      {activeHobbyIndex !== null && (
        <HobbyLightbox
          hobbies={data?.hobbies || []}
          activeIndex={activeHobbyIndex}
          onClose={handleCloseHobby}
          onSelectIndex={setActiveHobbyIndex}
        />
      )}

      {/* Routable Case Study Deep-Dive Modal */}
      {selectedCaseStudy && (
        <CaseStudyModal
          caseStudy={selectedCaseStudy}
          onClose={() => handleSelectCaseStudy(null, true)}
          onSelectProjectId={(projectId) => {
            const target = data.caseStudies?.find((cs) => cs.id === projectId && !cs.hidden);
            if (target) {
              handleSelectCaseStudy(target, true, lastTriggerRef.current);
            }
          }}
        />
      )}
    </div>
  );
}
