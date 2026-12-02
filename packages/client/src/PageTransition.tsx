import { useGSAP } from "@gsap/react";
import { useBlocker, useRouterState, type ShouldBlockFn } from "@tanstack/react-router";
import gsap from "gsap";
import { useCallback, useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP);

export default function PageTransition({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const outroTweenRef = useRef<gsap.core.Tween | null>(null);
  const resolveOutroRef = useRef<((shouldBlock: boolean) => void) | null>(null);
  const runOutroRef = useRef<((resolve: (shouldBlock: boolean) => void) => void) | null>(null);
  const resolvedPath = useRouterState({
    select: (state) => state.resolvedLocation?.pathname ?? state.location.pathname,
  });

  const shouldBlockFn: ShouldBlockFn = useCallback(({ current, next, action }) => {
    if (current.pathname === next.pathname) return false;

    if (action === "BACK" || action === "FORWARD" || action === "GO") {
      outroTweenRef.current?.kill();
      return false;
    }

    if (resolveOutroRef.current) return true;

    return new Promise<boolean>((resolve) => {
      const finish = (shouldBlock: boolean) => {
        if (resolveOutroRef.current !== finish) return;

        outroTweenRef.current = null;
        resolveOutroRef.current = null;
        resolve(shouldBlock);
      };

      resolveOutroRef.current = finish;
      const runOutro = runOutroRef.current;
      if (runOutro) {
        runOutro(finish);
      } else {
        finish(false);
      }
    });
  }, []);

  useBlocker({
    shouldBlockFn,
    enableBeforeUnload: false,
  });

  useGSAP(
    (_, contextSafe) => {
      if (!contextSafe) return;

      runOutroRef.current = contextSafe((finish: (shouldBlock: boolean) => void) => {
        const container = containerRef.current;
        if (!container) {
          finish(false);
          return;
        }

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const tween = gsap.to(container, {
          autoAlpha: 0,
          y: reduceMotion ? 0 : -10,
          duration: reduceMotion ? 0 : 0.24,
          ease: "power2.in",
          overwrite: "auto",
          onComplete: () => finish(false),
          onInterrupt: () => finish(true),
        });

        outroTweenRef.current = tween;
      });

      return () => {
        outroTweenRef.current?.kill();
        resolveOutroRef.current?.(true);
        outroTweenRef.current = null;
        resolveOutroRef.current = null;
        runOutroRef.current = null;
      };
    },
    { scope: containerRef },
  );

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      gsap.fromTo(
        container,
        { autoAlpha: 0, y: reduceMotion ? 0 : 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: reduceMotion ? 0 : 0.34,
          ease: "power3.out",
          clearProps: "opacity,visibility,transform",
          onComplete: () => {
            container.querySelector<HTMLElement>("[data-route-focus]")?.focus({
              preventScroll: true,
            });
          },
        },
      );
    },
    { dependencies: [resolvedPath], scope: containerRef, revertOnUpdate: true },
  );

  return (
    <div ref={containerRef} className="min-h-dvh">
      {children}
    </div>
  );
}
