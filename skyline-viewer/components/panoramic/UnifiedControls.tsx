"use client";

import { floors, type TimeKey } from "@/lib/panoramaConfig";
import { glass, roundedPanel, pressable } from "@/lib/ui";
import { cn } from "@/lib/utils";
import { ChevronUp, SunMedium, Sunrise, Sunset, MoonStar, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const timeMeta: Record<TimeKey, { label: string; Icon: any; gradient: string }> = {
  sunrise: {
    label: "Sunrise",
    Icon: Sunrise,
    gradient: "from-orange-400 to-pink-400",
  },
  noon: {
    label: "Noon",
    Icon: SunMedium,
    gradient: "from-yellow-300 to-amber-500",
  },
  sunset: {
    label: "Sunset",
    Icon: Sunset,
    gradient: "from-pink-500 to-purple-500",
  },
  night: {
    label: "Night",
    Icon: MoonStar,
    gradient: "from-slate-800 to-indigo-700",
  },
};

type Props = {
  activeFloor: number;
  setActiveFloor: (id: number) => void;
  activeTime: TimeKey;
  setActiveTime: (t: TimeKey) => void;
};

export function UnifiedControls({ activeFloor, setActiveFloor, activeTime, setActiveTime }: Props) {
  const [showFloorMenu, setShowFloorMenu] = useState(false);
  const floorMenuRef = useRef<HTMLDivElement>(null);

  // Close floor menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (floorMenuRef.current && !floorMenuRef.current.contains(event.target as Node)) {
        setShowFloorMenu(false);
      }
    };

    if (showFloorMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showFloorMenu]);

  const currentFloorLabel = floors.find((f) => f.id === activeFloor)?.label || `${activeFloor}th Floor`;
  const currentTimeLabel = timeMeta[activeTime].label;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-3">
      {/* Floor Dropdown (Absolute positioned above) */}
      {showFloorMenu && (
        <div
          ref={floorMenuRef}
          className={cn(
            glass,
            "absolute bottom-[110%] left-0 mb-2 p-2 rounded-xl grid grid-cols-3 gap-1 min-w-[200px] animate-in fade-in slide-in-from-bottom-2 duration-200"
          )}
        >
          {floors.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                setActiveFloor(f.id);
                setShowFloorMenu(false);
              }}
              className={cn(
                "px-3 py-2 rounded-lg text-xs font-medium transition-colors",
                f.id === activeFloor
                  ? "bg-amber-400 text-slate-950 shadow-sm"
                  : "text-slate-200 hover:bg-white/10"
              )}
            >
              {f.id}F
            </button>
          ))}
        </div>
      )}

      {/* Main Unified Bar */}
      <div className={cn(glass, "rounded-full p-1.5 flex items-center gap-1 sm:gap-2")}>
        {/* Floor Selector Trigger */}
        <button
          onClick={() => setShowFloorMenu(!showFloorMenu)}
          className={cn(
            pressable,
            "flex items-center gap-2 px-4 py-2 rounded-full",
            showFloorMenu ? "bg-white/10 text-white" : "text-slate-100"
          )}
        >
          <span className="font-semibold text-sm whitespace-nowrap">{activeFloor}F</span>
          {showFloorMenu ? <ChevronDown className="w-4 h-4 opacity-70" /> : <ChevronUp className="w-4 h-4 opacity-70" />}
        </button>

        <div className="w-px h-6 bg-white/10 mx-1" />

        {/* Time Selector */}
        <div className="flex items-center gap-1">
          {(Object.keys(timeMeta) as TimeKey[]).map((key) => {
            const { Icon, label } = timeMeta[key];
            const active = key === activeTime;
            return (
              <button
                key={key}
                onClick={() => setActiveTime(key)}
                className={cn(
                  "p-2 rounded-full transition-all duration-200 relative group",
                  active ? "bg-white/10 text-amber-400" : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                )}
                title={label}
              >
                <Icon className={cn("w-5 h-5", active && "fill-current")} />
                {active && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-amber-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Context Label */}
      <div className="text-xs font-medium text-white/80 tracking-wide shadow-black/50 drop-shadow-md bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full">
        {currentFloorLabel} • {currentTimeLabel}
      </div>
    </div>
  );
}
