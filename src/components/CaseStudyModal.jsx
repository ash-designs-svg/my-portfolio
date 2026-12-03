import React, { useEffect, useRef } from 'react';
import NmcdCaseStudy from './NmcdCaseStudy';
import SharraeLyonCaseStudy from './SharraeLyonCaseStudy';
import DynastyShopCaseStudy from './DynastyShopCaseStudy';
import TinyTownCaseStudy from './TinyTownCaseStudy';
import BotanicusCaseStudy from './BotanicusCaseStudy';
import StandaloneCaseStudyPage from './StandaloneCaseStudyPage';

export default function CaseStudyModal({ caseStudy, onClose, onSelectProjectId }) {
  const containerRef = useRef(null);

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
  }, [caseStudy?.id]);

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
        onClick={(e) => e.stopPropagation()}
        style={{
          background: isCustomTheme ? 'transparent' : '#141417',
          color: '#f8fafc',
          borderRadius: '20px',
          width: 'min(96vw, 100%)',
          maxWidth: '1240px',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'auto',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.72)',
          position: 'relative',
        }}
      >
        {renderCaseStudy()}
      </div>
    </div>
  );
}
