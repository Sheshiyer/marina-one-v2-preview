"use client";

import { useEffect, useRef, useState } from "react";
import { floors, viewerDefaults, type TimeKey } from "@/lib/panoramaConfig";
import { PanoramaViewer } from "./PanoramaViewer";
import { UnifiedControls } from "./UnifiedControls";
import { ControlPanel } from "./ControlPanel";
import { MobileMenu } from "./MobileMenu";

export function PanoramaShell() {
  const [activeFloor, setActiveFloor] = useState<number>(floors[0].id);
  const [activeTime, setActiveTime] = useState<TimeKey>("noon");
  const [viewer, setViewer] = useState<any>(null);
  const [autoRotate, setAutoRotate] = useState(false);
  const inactivityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutorotate = () => {
    if (!viewer) return;
    // Clear any existing timer
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Respect reduced motion
    if (prefersReduced) return;

    inactivityTimerRef.current = setTimeout(() => {
      if (!viewer) return;
      // Set focus point & zoom before starting rotation
      viewer.setYaw?.(viewerDefaults.autoRotateYaw ?? 0);
      viewer.setPitch?.(viewerDefaults.autoRotatePitch ?? 0);
      viewer.setHfov?.(viewerDefaults.autoRotateHfov ?? viewerDefaults.defaultHfov);
      viewer.startAutoRotate?.(
        (viewerDefaults.autoRotateSpeed ?? viewerDefaults.autoRotate ?? -2) as number
      );
      setAutoRotate(true);
    }, viewerDefaults.inactivityTimeoutMs ?? 8000);
  };

  const handleReady = (instance?: any) => {
    if (instance) {
      setViewer(instance);
      if (viewerDefaults.autoRotate) {
        instance.startAutoRotate?.(viewerDefaults.autoRotate);
        setAutoRotate(true);
      }
    }
  };

  const zoomStep = 8;

  const onReset = () => {
    if (!viewer) return;
    viewer.setYaw(0);
    viewer.setPitch(0);
    viewer.setHfov(viewerDefaults.defaultHfov);
  };

  const onZoomIn = () => {
    if (!viewer) return;
    const current = viewer.getHfov();
    viewer.setHfov(Math.max(viewerDefaults.minHfov, current - zoomStep));
  };

  const onZoomOut = () => {
    if (!viewer) return;
    const current = viewer.getHfov();
    viewer.setHfov(Math.min(viewerDefaults.maxHfov, current + zoomStep));
  };

  const onToggleFullscreen = () => {
    if (!viewer) return;
    viewer.toggleFullscreen?.();
  };

  const onToggleAutoRotate = () => {
    if (!viewer) return;
    if (autoRotate) {
      viewer.stopAutoRotate?.();
      setAutoRotate(false);
    } else {
      viewer.startAutoRotate?.(viewerDefaults.autoRotate ?? -2);
      setAutoRotate(true);
    }
  };

  // Stop autorotation on any user activity and reschedule inactivity timer
  useEffect(() => {
    if (!viewer) return;

    const onActivity = () => {
      if (autoRotate) {
        viewer.stopAutoRotate?.();
        setAutoRotate(false);
      }
      scheduleAutorotate();
    };

    const events = ["pointerdown", "touchstart", "wheel", "keydown", "mousemove"] as const;
    events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));
    // initial schedule when viewer becomes available
    scheduleAutorotate();

    return () => {
      events.forEach((e) => window.removeEventListener(e, onActivity));
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
        inactivityTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewer]);

  useEffect(() => {
    if (typeof window === "undefined" || !viewer) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced && autoRotate) {
      viewer.stopAutoRotate?.();
      setAutoRotate(false);
    }
    // Reschedule inactivity timer whenever scene changes
    scheduleAutorotate();
  }, [viewer, autoRotate, activeFloor, activeTime]);

  return (
    <div className="relative w-full h-screen flex items-center justify-center z-10">
      <PanoramaViewer floors={floors} activeFloor={activeFloor} activeTime={activeTime} onReady={handleReady} />
      {/* Brand Logos - Top Left */}
      <div className="fixed top-0 left-0 z-30 pointer-events-none px-6 md:px-12 pt-8 md:pt-12 pb-10">
        <div className="flex items-center gap-4 md:gap-8">
          <img
            src="/logo-ashwin-sheth-white.svg"
            alt="Ashwin Sheth Group"
            className="object-contain drop-shadow-2xl h-10 md:h-16 w-auto transition-all duration-300"
          />
          <span className="text-white/30 text-xl md:text-3xl font-light">&</span>
          <img
            src="/logo-ym-infra-white.svg"
            alt="YM Infra"
            className="object-contain drop-shadow-2xl h-10 md:h-16 w-auto transition-all duration-300"
          />
        </div>
      </div>

      {/* Center Logo - One Marina */}
      <div className="fixed left-0 right-0 pointer-events-none z-30 flex justify-center top-6 md:top-8">
        <img
          src="/logo2.png"
          alt="One Marina"
          className="object-contain drop-shadow-2xl h-24 md:h-40 w-auto"
        />
      </div>

      {/* RERA Registration - Top Right */}
      <div className="fixed top-0 right-0 z-30 pointer-events-none px-6 md:px-12 pt-6 md:pt-10">
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 border border-white/10 shadow-2xl flex flex-col items-end text-white text-right">
          <p className="text-[9px] md:text-[11px] font-medium tracking-tight opacity-90 mb-0">
            MahaRERA Registration No.:
          </p>
          <p className="text-xl md:text-3xl font-light tracking-tight leading-none mb-1">
            P51900019619
          </p>
          <p className="text-[8px] md:text-[10px] font-medium opacity-80">
            maharera.mahaonline.gov.in
          </p>
        </div>
      </div>
      <UnifiedControls
        activeFloor={activeFloor}
        setActiveFloor={setActiveFloor}
        activeTime={activeTime}
        setActiveTime={setActiveTime}
      />
      <div className="md:hidden">
        <MobileMenu
          activeFloor={activeFloor}
          setActiveFloor={setActiveFloor}
          activeTime={activeTime}
          setActiveTime={setActiveTime}
        />
      </div>
      <ControlPanel
        onReset={onReset}
        onZoomIn={onZoomIn}
        onZoomOut={onZoomOut}
        onToggleFullscreen={onToggleFullscreen}
        autoRotate={autoRotate}
        onToggleAutoRotate={onToggleAutoRotate}
      />
    </div>
  );
}