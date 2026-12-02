import React from 'react';
import CaseStudyTemplate from './CaseStudyTemplate';

export default function StandaloneCaseStudyPage({ caseStudy, onClose }) {
  return <CaseStudyTemplate caseStudyId={caseStudy?.id} onClose={onClose} />;
}
