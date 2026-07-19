import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ElementType, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type LandingRevealTag = "div" | "article" | "figure";

type LandingRevealProps = {
  as?: LandingRevealTag;
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function LandingReveal({
  as = "div",
  children,
  className,
  delay = 0,
  y = 28,
}: LandingRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as ElementType;

  useGSAP(
    () => {
      const element = ref.current;
      if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.fromTo(
        element,
        { y },
        {
          y: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        },
      );
    },
    { scope: ref, dependencies: [delay, y] },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
