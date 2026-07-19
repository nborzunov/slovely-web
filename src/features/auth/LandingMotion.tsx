import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function LandingMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".landing-hero-copy > *", {
        y: 30,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from(".landing-hero-product", {
        y: 42,
        duration: 1,
        delay: 0.16,
        ease: "power3.out",
      });
      gsap.from(".hero-photo img", { scale: 1.08, duration: 1.5, ease: "power2.out" });

      const responsive = gsap.matchMedia();
      responsive.add("(min-width: 900px)", () => {
        ScrollTrigger.create({
          trigger: ".landing-loop",
          start: "top top",
          end: "bottom bottom",
          pin: ".landing-section-copy",
          pinSpacing: false,
        });
      });
      gsap.utils.toArray<HTMLElement>(".story-word").forEach((word, index) => {
        gsap.to(word, {
          color: "#fffaf7",
          scrollTrigger: {
            trigger: ".landing-feedback",
            start: `top+=${index * 8} 72%`,
            end: `top+=${index * 8 + 180} 45%`,
            scrub: true,
          },
        });
      });
      return () => responsive.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
