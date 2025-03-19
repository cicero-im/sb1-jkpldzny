import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import { ArrowRight } from 'lucide-react';

const CiceroLanding = () => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    lenis.on('scroll', ({ progress }: { progress: number }) => {
      if (!scrollContainerRef.current) return;
      
      const elements = {
        verticalLine: scrollContainerRef.current.querySelector<HTMLElement>('.vertical-line'),
        horizontalLine: scrollContainerRef.current.querySelector<HTMLElement>('.horizontal-line'),
        circle1: scrollContainerRef.current.querySelector<HTMLElement>('.circle-1'),
        circle2: scrollContainerRef.current.querySelector<HTMLElement>('.circle-2'),
        circle3: scrollContainerRef.current.querySelector<HTMLElement>('.circle-3'),
        text1: scrollContainerRef.current.querySelector<HTMLElement>('.text-1'),
        text2: scrollContainerRef.current.querySelector<HTMLElement>('.text-2'),
        dot1: scrollContainerRef.current.querySelector<HTMLElement>('.dot-1'),
        dot2: scrollContainerRef.current.querySelector<HTMLElement>('.dot-2'),
        dot3: scrollContainerRef.current.querySelector<HTMLElement>('.dot-3'),
        dot4: scrollContainerRef.current.querySelector<HTMLElement>('.dot-4'),
        rect1: scrollContainerRef.current.querySelector<HTMLElement>('.rectangle-1'),
        rect2: scrollContainerRef.current.querySelector<HTMLElement>('.rectangle-2'),
        contractLine1: scrollContainerRef.current.querySelector<HTMLElement>('.contract-line-1'),
        contractLine2: scrollContainerRef.current.querySelector<HTMLElement>('.contract-line-2'),
        contractLine3: scrollContainerRef.current.querySelector<HTMLElement>('.contract-line-3'),
        contractLine4: scrollContainerRef.current.querySelector<HTMLElement>('.contract-line-4'),
        contractLine5: scrollContainerRef.current.querySelector<HTMLElement>('.contract-line-5'),
        cta: scrollContainerRef.current.querySelector<HTMLElement>('.cta-container'),
      };

      if (elements.verticalLine) {
        elements.verticalLine.style.height = `${Math.min(100 + progress * 20, 120)}vh`;
        elements.verticalLine.style.opacity = `${0.2 + progress * 0.4}`;
      }

      if (elements.horizontalLine) {
        elements.horizontalLine.style.transform = `scaleX(${Math.min(progress * 2, 1)})`;
        elements.horizontalLine.style.opacity = `${Math.min(progress * 2, 0.3)}`;
      }

      if (elements.circle1) {
        elements.circle1.style.opacity = `${Math.min(progress * 2.5, 0.8)}`;
        elements.circle1.style.transform = `translate(-50%, -50%) scale(${0.5 + progress * 0.7})`;
      }

      if (elements.circle2) {
        elements.circle2.style.opacity = `${Math.min((progress - 0.2) * 2.5, 0.6)}`;
        elements.circle2.style.transform = `translate(-50%, -50%) scale(${0.4 + (progress - 0.2) * 0.8})`;
      }

      if (elements.circle3) {
        elements.circle3.style.opacity = `${Math.min((progress - 0.4) * 2, 0.3)}`;
        elements.circle3.style.transform = `translate(-50%, -50%) scale(${0.3 + (progress - 0.4) * 0.8})`;
      }

      if (elements.text1) {
        elements.text1.style.opacity = `${Math.min((progress - 0.15) * 3, 1)}`;
        elements.text1.style.transform = `translateY(${Math.max(30 - (progress - 0.15) * 60, 0)}px)`;
      }

      if (elements.text2) {
        elements.text2.style.opacity = `${Math.min((progress - 0.3) * 3, 1)}`;
        elements.text2.style.transform = `translateY(${Math.max(30 - (progress - 0.3) * 60, 0)}px)`;
      }

      if (elements.dot1) {
        elements.dot1.style.transform = `translate(-50%, -50%) scale(${Math.min((progress - 0.25) * 4, 1)})`;
      }

      if (elements.dot2) {
        elements.dot2.style.transform = `translate(-50%, -50%) scale(${Math.min((progress - 0.35) * 4, 1)})`;
      }

      if (elements.dot3) {
        elements.dot3.style.transform = `translate(-50%, -50%) scale(${Math.min((progress - 0.45) * 4, 1)})`;
      }

      if (elements.dot4) {
        elements.dot4.style.transform = `translate(-50%, -50%) scale(${Math.min((progress - 0.55) * 4, 1)})`;
      }

      if (elements.rect1) {
        elements.rect1.style.opacity = `${Math.min((progress - 0.6) * 2.5, 0.95)}`;
        elements.rect1.style.width = `${15 + progress * 20}vw`;
      }

      if (elements.rect2) {
        elements.rect2.style.opacity = `${Math.min((progress - 0.7) * 2.5, 0.85)}`;
        elements.rect2.style.width = `${10 + progress * 15}vw`;
      }

      if (elements.cta) {
        elements.cta.style.opacity = `${Math.min((progress - 0.8) * 3, 1)}`;
        elements.cta.style.transform = `translateY(${Math.max(50 - (progress - 0.8) * 100, 0)}px)`;
      }

      const lineDelay = 0.05;
      if (elements.contractLine1) {
        elements.contractLine1.style.transform = `scaleX(${Math.min((progress - 0.35) * 5, 1)})`;
      }
      if (elements.contractLine2) {
        elements.contractLine2.style.transform = `scaleX(${Math.min((progress - (0.35 + lineDelay)) * 5, 1)})`;
      }
      if (elements.contractLine3) {
        elements.contractLine3.style.transform = `scaleX(${Math.min((progress - (0.35 + lineDelay * 2)) * 5, 1)})`;
      }
      if (elements.contractLine4) {
        elements.contractLine4.style.transform = `scaleX(${Math.min((progress - (0.35 + lineDelay * 3)) * 5, 1)})`;
      }
      if (elements.contractLine5) {
        elements.contractLine5.style.transform = `scaleX(${Math.min((progress - (0.35 + lineDelay * 4)) * 5, 1)})`;
      }
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  const handleGetStarted = () => {
    navigate('/dashboard');
  };

  const handleLearnMore = () => {
    navigate('/about');
  };

  return (
    <div ref={scrollContainerRef} className="scroll-container">
      <div className="subtle-gradient"></div>
      <div className="red-glow"></div>

      <h1 className="cicero-wordmark">CICERO</h1>

      <div className="vertical-line"></div>
      <div className="horizontal-line"></div>

      <div className="circle circle-1"></div>
      <div className="circle circle-2"></div>
      <div className="circle circle-3"></div>

      <div className="floating-text text-1">
        Two sovereign minds converge. Free will crystallized into form, the sacred space where independent thoughts
        align.
      </div>
      <div className="floating-text text-2">
        In the delicate balance between intention and choice, we find the architecture of mutual determination.
      </div>

      <div className="scarlet-dot dot-1"></div>
      <div className="scarlet-dot dot-2"></div>
      <div className="scarlet-dot dot-3"></div>
      <div className="scarlet-dot dot-4"></div>

      <div className="scarlet-rectangle rectangle-1"></div>
      <div className="scarlet-rectangle rectangle-2"></div>

      <div className="contract-line contract-line-1"></div>
      <div className="contract-line contract-line-2"></div>
      <div className="contract-line contract-line-3"></div>
      <div className="contract-line contract-line-4"></div>
      <div className="contract-line contract-line-5"></div>

      <div className="cta-container">
        <button className="cta-button primary" onClick={handleGetStarted}>
          Get Started
          <ArrowRight size={20} />
        </button>
        <button className="cta-button secondary" onClick={handleLearnMore}>
          Learn More
        </button>
      </div>

      <div className="grain-overlay"></div>
    </div>
  );
};

export default CiceroLanding;