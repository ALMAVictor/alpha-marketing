import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import ManifestoSection from '../components/sections/ManifestoSection';
import SolutionSection from '../components/sections/SolutionSection';
import ROICalculator from '../components/sections/ROICalculator';
import QuickDiagnosticForm from '../components/sections/QuickDiagnosticForm';
import ProcessSection from '../components/sections/ProcessSection';
import CaseStudiesSection from '../components/sections/CaseStudiesSection';
import QualificationSection from '../components/sections/QualificationSection';
import TestimonialSection from '../components/sections/TestimonialSection';
import FinalCTASection from '../components/sections/FinalCTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <SolutionSection />
      <ROICalculator />
      <QuickDiagnosticForm />
      <ProcessSection />
      <CaseStudiesSection />
      <QualificationSection />
      <TestimonialSection />
      <FinalCTASection />
    </>
  );
}

