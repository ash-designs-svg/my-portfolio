import React, { useEffect, useRef } from 'react';
import NmcdCaseStudy from './NmcdCaseStudy';
import SharraeLyonCaseStudy from './SharraeLyonCaseStudy';
import DynastyShopCaseStudy from './DynastyShopCaseStudy';
import TinyTownCaseStudy from './TinyTownCaseStudy';
import BotanicusCaseStudy from './BotanicusCaseStudy';
import StandaloneCaseStudyPage from './StandaloneCaseStudyPage';

const TITLE_ID_BY_PROJECT = {
  'nmcd-internship': 'nmcd-title',
  'sharrae-lyon': 'sharrae-title',
  'the-dynasty-shop': 'dynasty-title',
  'botanicus-art-ensemble': 'botanicus-title',
};

export default function CaseStudyModal({ caseStudy, onClose, onSelectProjectId }) {
  const containerRef = useRef(null);
  const titleId = TITLE_ID_BY_PROJECT[caseStudy?.id] || 'case-study-modal-title';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0 });
    const frameId = window.requestAnimationFrame(() => {
      const heading = document.getElementById(titleId);
      if (heading && typeof heading.focus === 'function') {
        heading.focus({ preventScroll: true });
      } else {
        containerRef.current?.focus({ preventScroll: true });
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [caseStudy?.id, titleId]);

  const isCustomTheme =
    caseStudy?.id === 'botanicus-art-ensemble' ||
    caseStudy?.id === 'the-dynasty-shop' ||
    caseStudy?.id === 'sharrae-lyon' ||
    caseStudy?.id === 'nmcd-internship';

  const renderCaseStudy = () => {
    switch (caseStudy?.id) {
      case 'nmcd-internship':
        return <NmcdCaseStudy onClose={onClose} onSelectProjectId={onSelectProjectId} />;
      case 'sharrae-lyon':
        return <SharraeLyonCaseStudy onClose={onClose} />;
      case 'the-dynasty-shop':
        return <DynastyShopCaseStudy onClose={onClose} />;
      case 'tiny-town-ar':
        return <TinyTownCaseStudy onClose={onClose} />;
      case 'botanicus-art-ensemble':
        return <BotanicusCaseStudy onClose={onClose} />;
      default:
        return <StandaloneCaseStudyPage caseStudy={caseStudy} onClose={onClose} />;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={containerRef}
        className="modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: isCustomTheme ? 'transparent' : '#141417',
        }}
      >
        {renderCaseStudy()}
      </div>
    </div>
  );
}
