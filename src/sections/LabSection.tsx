import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FlexCarousel from '../components/FlexCarousel';
import { LAB_ITEMS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export type LabAnimationState =
  | 'AUTO_LOOP'
  | 'ENTERING_INTERACTIVE_MODE'
  | 'SCROLL_INTERACTION'
  | 'EXITING_INTERACTIVE_MODE';

const BASE = import.meta.env.BASE_URL;

const LAB_SLIDE_MAP: Record<string, string> = {
  codeburner: `${BASE}lab/codeburner.svg`,
  phisheye: `${BASE}lab/phisheye.svg`,
  starkforge: `${BASE}lab/starkforge.svg`,
  tagger: `${BASE}lab/tagger.svg`,
  gridverse: `${BASE}lab/gridverse.svg`,
  jarvx: `${BASE}lab/jarvx.svg`,
};

export function LabSection() {
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const stateRef = useRef<LabAnimationState>('AUTO_LOOP');

  const [labState, setLabState] = useState<LabAnimationState>('AUTO_LOOP');
  const [activeIndex, setActiveIndex] = useState(0);
  const [targetIndex, setTargetIndex] = useState<number | undefined>(undefined);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  const setStateSafe = useCallback((next: LabAnimationState) => {
    stateRef.current = next;
    setLabState(next);
  }, []);

  const killTrigger = useCallback(() => {
    if (stRef.current) {
      stRef.current.kill();
      stRef.current = null;
    }
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const enterInteractiveMode = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    if (
      stateRef.current === 'ENTERING_INTERACTIVE_MODE' ||
      stateRef.current === 'SCROLL_INTERACTION'
    ) {
      return;
    }

    killTrigger();
    setStateSafe('ENTERING_INTERACTIVE_MODE');
    // Smoothly bring Card 1 into center without any layout jump
    setTargetIndex(0);

    if (!sectionRef.current) return;
    setStateSafe('SCROLL_INTERACTION');

    // Non-pinning ScrollTrigger: zero layout shift on enter/leave
    stRef.current = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 72%',
      end: 'bottom 28%',
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (stateRef.current !== 'SCROLL_INTERACTION') return;
        const idx = Math.min(
          LAB_ITEMS.length - 1,
          Math.max(0, Math.floor(self.progress * LAB_ITEMS.length))
        );
        setTargetIndex((prev) => (prev === idx ? prev : idx));
      },
    });
  }, [killTrigger, setStateSafe]);

  const exitInteractiveMode = useCallback(() => {
    if (stateRef.current === 'AUTO_LOOP' || stateRef.current === 'EXITING_INTERACTIVE_MODE') {
      return;
    }
    setStateSafe('EXITING_INTERACTIVE_MODE');
    killTrigger();
    // Clear targetIndex so FlexCarousel resumes autoLoop from its exact current position
    setTargetIndex(undefined);
    setStateSafe('AUTO_LOOP');
  }, [killTrigger, setStateSafe]);

  // Touch devices: tap outside #lab exits interactive scroll mode
  useEffect(() => {
    const onDocPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      if (
        sectionRef.current &&
        !sectionRef.current.contains(e.target as Node) &&
        (stateRef.current === 'SCROLL_INTERACTION' ||
          stateRef.current === 'ENTERING_INTERACTIVE_MODE')
      ) {
        exitInteractiveMode();
      }
    };
    document.addEventListener('pointerdown', onDocPointerDown, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', onDocPointerDown);
      killTrigger();
    };
  }, [killTrigger, exitInteractiveMode]);

  const carouselItems = LAB_ITEMS.map((item) => ({
    src: LAB_SLIDE_MAP[item.slug] ?? '/lab/codeburner.svg',
    alt: `${item.title} — ${item.summary}`,
    title: item.title,
    subtitle: `${item.tag} · ${item.meta}`,
  }));

  const activeItem = LAB_ITEMS[activeIndex] ?? LAB_ITEMS[0];

  return (
    <section
      className="sh-well shlb-section"
      id="lab"
      ref={sectionRef}
      data-lab-state={labState}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') enterInteractiveMode();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'touch') exitInteractiveMode();
      }}
      onPointerDown={(e) => {
        if (e.pointerType === 'touch') enterInteractiveMode();
      }}
    >
      <div className="shlb-sticky sh-pad">
        <div className="sh-wrap">
          <div className="sh-sec-head" style={{ marginBottom: 28 }}>
            <div className="sh-sec-head-left">
              <div className="sh-eyebrow">
                // Experiments and tooling ·{' '}
                <span style={{ color: 'var(--lime)' }}>
                  {labState === 'AUTO_LOOP' ? 'auto loop' : 'scroll interactive'}
                </span>
              </div>
              <h2 className="sh-h2">What I build to learn &amp; test.</h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <Link to={`/lab/${activeItem.slug}`} className="sh-btn-sm">
                <span>Inspect {activeItem.title}</span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/lab" className="sh-link-arrow">
                <span>0{LAB_ITEMS.length} All lab builds</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div style={{ width: '100%', height: isMobile ? '440px' : '560px', position: 'relative' }}>
            <FlexCarousel
              items={carouselItems}
              preset="liquid"
              intro="rise"
              cardHeight={isMobile ? 0.52 : 0.79}
              gap={isMobile ? 16 : 41}
              squeeze={0.2}
              focusOnClick
              captions
              fit="landscape"
              radius={isMobile ? 24 : 37}
              lensWidth={0.99}
              lensHeight={1.2}
              tilt={-21}
              roundness={0}
              bend={0.59}
              reach={0.42}
              dispersion={1.99}
              liquid={0.57}
              followCursor={false}
              autoLoop={labState === 'AUTO_LOOP'}
              autoLoopSpeed={52}
              captureWheel={false}
              targetIndex={targetIndex}
              onChange={(index) => setActiveIndex(index)}
              onSelect={(index) => {
                const chosen = LAB_ITEMS[index];
                if (chosen) navigate(`/lab/${chosen.slug}`);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
