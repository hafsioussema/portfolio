"use client";

import type { RefObject } from "react";
import { gsap, SplitText, useGSAP, reducedMotion } from "@/lib/gsap";

// [data-split] titles rise line by line from a mask; [data-fade] blocks drift up. Once each.
export function useReveal(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      if (reducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-split]", scope.current).forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.15,
              ease: "expo.out",
              stagger: 0.09,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-fade]", scope.current).forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          delay: Number(el.dataset.fade) || 0,
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });
    },
    { scope },
  );
}
