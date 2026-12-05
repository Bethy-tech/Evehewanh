"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Cloud,
  CloudRain,
  CloudSun,
  Droplets,
  KeyRound,
  Lock,
  MapPin,
  RotateCcw,
  Sun,
  Wind,
  X,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";

interface CityWeather {
  id: string;
  name: string;
  tempC: number;
  feelsLikeC: number;
  condition: string;
  highC: number;
  lowC: number;
  humidityPct: number;
  windKmh: number;
  uvIndex: string;
  hourly: Array<{ time: string; tempC: number; icon: "sun" | "cloud-sun" | "cloud" | "rain" }>;
  weekly: Array<{ day: string; condition: string; highC: number; lowC: number; icon: "sun" | "cloud-sun" | "cloud" | "rain" }>;
}

const ETHIOPIA_WEATHER: CityWeather[] = [
  {
    id: "addis",
    name: "Addis Ababa",
    tempC: 21,
    feelsLikeC: 20,
    condition: "Partly Cloudy",
    highC: 23,
    lowC: 11,
    humidityPct: 48,
    windKmh: 12,
    uvIndex: "Moderate (5)",
    hourly: [
      { time: "Now", tempC: 21, icon: "cloud-sun" },
      { time: "14:00", tempC: 23, icon: "sun" },
      { time: "17:00", tempC: 20, icon: "cloud-sun" },
      { time: "20:00", tempC: 15, icon: "cloud" },
      { time: "23:00", tempC: 12, icon: "cloud" },
    ],
    weekly: [
      { day: "Today", condition: "Partly Cloudy", highC: 23, lowC: 11, icon: "cloud-sun" },
      { day: "Tomorrow", condition: "Sunny Intervals", highC: 24, lowC: 11, icon: "sun" },
      { day: "Mon", condition: "Mostly Sunny", highC: 24, lowC: 10, icon: "sun" },
      { day: "Tue", condition: "Afternoon Clouds", highC: 22, lowC: 12, icon: "cloud" },
      { day: "Wed", condition: "Light Shower", highC: 20, lowC: 11, icon: "rain" },
    ],
  },
  {
    id: "adama",
    name: "Adama",
    tempC: 27,
    feelsLikeC: 26,
    condition: "Warm & Clear",
    highC: 29,
    lowC: 15,
    humidityPct: 36,
    windKmh: 15,
    uvIndex: "High (7)",
    hourly: [
      { time: "Now", tempC: 27, icon: "sun" },
      { time: "14:00", tempC: 29, icon: "sun" },
      { time: "17:00", tempC: 26, icon: "cloud-sun" },
      { time: "20:00", tempC: 21, icon: "cloud" },
      { time: "23:00", tempC: 17, icon: "cloud" },
    ],
    weekly: [
      { day: "Today", condition: "Warm & Clear", highC: 29, lowC: 15, icon: "sun" },
      { day: "Tomorrow", condition: "Sunny", highC: 30, lowC: 16, icon: "sun" },
      { day: "Mon", condition: "Partly Cloudy", highC: 28, lowC: 15, icon: "cloud-sun" },
      { day: "Tue", condition: "Clear", highC: 29, lowC: 14, icon: "sun" },
      { day: "Wed", condition: "Mild Breeze", highC: 27, lowC: 15, icon: "cloud-sun" },
    ],
  },
  {
    id: "hawassa",
    name: "Hawassa",
    tempC: 24,
    feelsLikeC: 24,
    condition: "Mild & Breezy",
    highC: 26,
    lowC: 13,
    humidityPct: 52,
    windKmh: 10,
    uvIndex: "Moderate (6)",
    hourly: [
      { time: "Now", tempC: 24, icon: "cloud-sun" },
      { time: "14:00", tempC: 26, icon: "sun" },
      { time: "17:00", tempC: 23, icon: "cloud-sun" },
      { time: "20:00", tempC: 18, icon: "cloud" },
      { time: "23:00", tempC: 15, icon: "cloud" },
    ],
    weekly: [
      { day: "Today", condition: "Mild & Breezy", highC: 26, lowC: 13, icon: "cloud-sun" },
      { day: "Tomorrow", condition: "Sunny", highC: 27, lowC: 13, icon: "sun" },
      { day: "Mon", condition: "Partly Cloudy", highC: 25, lowC: 14, icon: "cloud-sun" },
      { day: "Tue", condition: "Light Rain", highC: 23, lowC: 13, icon: "rain" },
      { day: "Wed", condition: "Sunny Intervals", highC: 26, lowC: 12, icon: "sun" },
    ],
  },
];

function WeatherIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: "sun" | "cloud-sun" | "cloud" | "rain";
  className?: string;
}) {
  if (icon === "sun") return <Sun className={cn(className, "text-amber-500")} aria-hidden="true" />;
  if (icon === "cloud-sun")
    return <CloudSun className={cn(className, "text-sky-600")} aria-hidden="true" />;
  if (icon === "rain")
    return <CloudRain className={cn(className, "text-sky-700")} aria-hidden="true" />;
  return <Cloud className={cn(className, "text-slate-500")} aria-hidden="true" />;
}

export function WeatherDisguiseGate({ children }: { children: ReactNode }) {
  const {
    hydrated,
    isWeatherDisguised,
    hasPin,
    userId,
    enterWeatherDisguise,
    unlockSession,
    verifyPin,
    setupPin,
    resetAnonymousIdentity,
    t,
  } = useApp();

  const [cityIndex, setCityIndex] = useState(0);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [confirmPinInput, setConfirmPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const pointerDownRef = useRef<{
    pointerId: number;
    time: number;
    x: number;
    y: number;
    target: EventTarget | null;
  } | null>(null);
  const lastTapRef = useRef<{ time: number; x: number; y: number; pointerType: string } | null>(
    null
  );

  const city = ETHIOPIA_WEATHER[cityIndex];

  // Use one pointer path for mouse and touch so browser-specific dblclick behavior cannot diverge.
  useEffect(() => {
    if (!hydrated) return;

    pointerDownRef.current = null;
    lastTapRef.current = null;

    const isInteractiveTarget = (target: EventTarget | null) =>
      target instanceof Element &&
      Boolean(
        target.closest(
          "a, button, input, textarea, select, label, summary, form, [tabindex]:not([tabindex='-1']), [role='button'], [role='link'], [role='menuitem'], [role='tab'], [role='checkbox'], [role='radio'], [role='switch'], [role='slider'], [role='spinbutton'], [role='combobox'], [role='listbox'], [role='option'], [role='gridcell'], [role='treeitem'], [role='textbox'], [role='searchbox'], [contenteditable='true']"
        )
      );

    const clearTapSequence = () => {
      pointerDownRef.current = null;
      lastTapRef.current = null;
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        !event.isPrimary ||
        (event.pointerType === "mouse" && event.button !== 0) ||
        isInteractiveTarget(event.target)
      ) {
        clearTapSequence();
        return;
      }

      pointerDownRef.current = {
        pointerId: event.pointerId,
        time: Date.now(),
        x: event.clientX,
        y: event.clientY,
        target: event.target,
      };
    };

    const handlePointerUp = (event: PointerEvent) => {
      const down = pointerDownRef.current;
      pointerDownRef.current = null;

      if (
        !down ||
        down.pointerId !== event.pointerId ||
        Date.now() - down.time > 700 ||
        Math.hypot(event.clientX - down.x, event.clientY - down.y) > 14 ||
        isInteractiveTarget(down.target) ||
        isInteractiveTarget(event.target)
      ) {
        lastTapRef.current = null;
        return;
      }

      const now = Date.now();
      const previousTap = lastTapRef.current;
      if (
        previousTap &&
        previousTap.pointerType === event.pointerType &&
        now - previousTap.time <= 700 &&
        Math.hypot(event.clientX - previousTap.x, event.clientY - previousTap.y) <= 64
      ) {
        lastTapRef.current = null;
        if (isWeatherDisguised) {
          setPinError("");
          setPinInput("");
          setConfirmPinInput("");
          setPinModalOpen(true);
        } else {
          enterWeatherDisguise();
        }
        return;
      }

      lastTapRef.current = {
        time: now,
        x: event.clientX,
        y: event.clientY,
        pointerType: event.pointerType,
      };
    };

    const handlePointerCancel = () => clearTapSequence();

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("pointerup", handlePointerUp, true);
    window.addEventListener("pointercancel", handlePointerCancel, true);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("pointerup", handlePointerUp, true);
      window.removeEventListener("pointercancel", handlePointerCancel, true);
    };
  }, [hydrated, isWeatherDisguised, enterWeatherDisguise]);

  const handleUnlockWithPin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{4}$/.test(pinInput)) {
      setPinError("Please enter your 4-digit PIN.");
      return;
    }
    if (!(await verifyPin(pinInput))) {
      setPinError("Incorrect PIN. Try again.");
      setPinInput("");
      return;
    }
    setPinModalOpen(false);
    unlockSession();
  };

  const handleFirstTimePinAndEnter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.length > 0) {
      if (!/^\d{4}$/.test(pinInput)) {
        setPinError("PIN must be 4 digits.");
        return;
      }
      if (pinInput !== confirmPinInput) {
        setPinError("PINs do not match.");
        return;
      }
      const saved = await setupPin(pinInput);
      if (!saved) {
        setPinError("Secure PIN setup is unavailable in this browser.");
        return;
      }
    }
    setPinModalOpen(false);
    unlockSession();
  };

  if (!hydrated || isWeatherDisguised) {
    // Render weather on the server and until hydration is complete. EVE children
    // must not be included in initial HTML or remain visible after refresh.
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#E8F2FC] via-[#F2F7FC] to-[#FFFFFF] px-4 py-6 text-[#1A2633] select-none sm:py-10"
    >
      <div className="mx-auto max-w-xl space-y-4">
        <button
          type="button"
          onClick={() => {
            setPinError("");
            setPinInput("");
            setConfirmPinInput("");
            setPinModalOpen(true);
          }}
          className="sr-only focus:not-sr-only focus:mx-auto focus:flex focus:items-center focus:gap-2 focus:rounded-full focus:border focus:border-[#D5E2EE] focus:bg-white focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#2A6BB3]"
        >
          <KeyRound className="h-4 w-4" aria-hidden="true" />
          Private access
        </button>
        {/* City switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {ETHIOPIA_WEATHER.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(ev) => {
                ev.stopPropagation();
                setCityIndex(idx);
              }}
              className={cn(
                "rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                idx === cityIndex
                  ? "bg-[#2A6BB3] text-white shadow-xs"
                  : "border border-[#D5E2EE] bg-white/80 text-[#54667A] hover:bg-white"
              )}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Hero Weather Card */}
        <div className="rounded-3xl border border-[#DAE5F0] bg-white p-7 text-center shadow-sm sm:p-9">
          <div className="inline-flex items-center gap-1.5 text-[#2A6BB3]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <h1 className="text-xl font-bold tracking-tight text-[#1A2633]">{city.name}</h1>
          </div>
          <p className="mt-1 text-xs text-[#647589]">
            Today&apos;s Weather Overview &bull; Sample forecast data
          </p>

          <div className="my-5 flex items-center justify-center gap-4">
            <WeatherIcon icon="cloud-sun" className="h-14 w-14" />
            <span className="text-6xl font-light tracking-tight text-[#1A2633]">
              {city.tempC}°
            </span>
          </div>

          <p className="text-base font-semibold text-[#1A2633]">{city.condition}</p>
          <p className="mt-1 text-xs text-[#647589]">
            H: {city.highC}° &bull; L: {city.lowC}° &bull; Feels like {city.feelsLikeC}°
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col items-center rounded-2xl border border-[#DAE5F0] bg-white p-4 shadow-2xs">
            <Droplets className="h-4 w-4 text-[#2A6BB3]" aria-hidden="true" />
            <span className="mt-1.5 text-sm font-bold text-[#1A2633]">{city.humidityPct}%</span>
            <span className="text-[11px] text-[#647589]">Humidity</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-[#DAE5F0] bg-white p-4 shadow-2xs">
            <Wind className="h-4 w-4 text-[#2A6BB3]" aria-hidden="true" />
            <span className="mt-1.5 text-sm font-bold text-[#1A2633]">{city.windKmh} km/h</span>
            <span className="text-[11px] text-[#647589]">Wind</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-[#DAE5F0] bg-white p-4 shadow-2xs">
            <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span className="mt-1.5 text-sm font-bold text-[#1A2633]">{city.uvIndex}</span>
            <span className="text-[11px] text-[#647589]">UV Index</span>
          </div>
        </div>

        {/* Hourly Forecast */}
        <div className="rounded-2xl border border-[#DAE5F0] bg-white p-5 shadow-2xs">
          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#647589]">
            Hourly Forecast
          </p>
          <div className="grid grid-cols-5 gap-2 text-center">
            {city.hourly.map((slot) => (
              <div key={slot.time} className="flex flex-col items-center gap-2">
                <span className="text-xs text-[#647589]">{slot.time}</span>
                <WeatherIcon icon={slot.icon} className="h-5 w-5" />
                <span className="text-sm font-semibold text-[#1A2633]">{slot.tempC}°</span>
              </div>
            ))}
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div className="rounded-2xl border border-[#DAE5F0] bg-white p-5 shadow-2xs">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#647589]">
            5-Day General Forecast
          </p>
          <div className="divide-y divide-[#EEF3F8]">
            {city.weekly.map((day) => (
              <div key={day.day} className="flex items-center justify-between py-2.5 text-sm">
                <span className="w-24 font-semibold text-[#1A2633]">{day.day}</span>
                <div className="flex flex-1 items-center gap-2 text-[#5D6E82]">
                  <WeatherIcon icon={day.icon} className="h-4 w-4" />
                  <span className="text-xs">{day.condition}</span>
                </div>
                <span className="font-semibold text-[#1A2633]">
                  {day.highC}° / {day.lowC}°
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="pt-2 text-center text-[11px] text-[#7B8B9D]">
          Static demo forecast &bull; Not live weather
        </p>
      </div>

      {/* PIN Access Modal — Opened by double-tapping anywhere on the Weather screen */}
      {pinModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
          onClick={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget) setPinModalOpen(false);
          }}
        >
          <div className="w-full max-w-sm rounded-3xl border border-[#DBEAE1] bg-white p-6 text-[#15221B] shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img
                  src="/images/eve-logo.jpg"
                  alt={t.brand.name}
                  className="h-9 w-9 rounded-full object-cover border border-[#CBE6D6]"
                />
                <div>
                  <p className="text-sm font-bold text-[#1E5E42]">{t.brand.name}</p>
                  <p className="text-[11px] text-[#5A6D62]">{userId}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPinModalOpen(false)}
                aria-label="Close"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F2F9F5] text-[#1E5E42] hover:bg-[#EBF7F0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {hasPin ? (
              <form onSubmit={handleUnlockWithPin} className="mt-5 space-y-4">
                <div className="flex items-center gap-2 text-[#1E5E42]">
                  <Lock className="h-4 w-4" />
                  <h2 className="text-base font-bold">Enter Private PIN</h2>
                </div>
                <p className="text-xs text-[#5A6D62]">
                  Enter your 4-digit PIN to open {t.brand.name}.
                </p>
                <p className="text-[11px] leading-relaxed text-[#7B8B9D]">
                  This PIN is a browser-level disguise, not production authentication or data encryption.
                </p>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  autoFocus
                  value={pinInput}
                  onChange={(e) => {
                    setPinError("");
                    setPinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
                  }}
                  placeholder="••••"
                  className="w-full rounded-xl border border-[#CBE6D6] bg-[#F2F9F5] py-3 text-center text-2xl tracking-[0.6em] text-[#15221B] focus:border-[#1E5E42] focus:outline-none"
                />
                {pinError && <p className="text-xs font-medium text-red-600">{pinError}</p>}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#1E5E42] py-3 text-sm font-bold text-white hover:bg-[#267350] cursor-pointer"
                >
                  Unlock {t.brand.name}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPinModalOpen(false);
                    resetAnonymousIdentity();
                  }}
                  className="flex w-full items-center justify-center gap-1.5 text-xs text-[#5A6D62] hover:text-[#1E5E42] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset anonymous profile &amp; PIN</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleFirstTimePinAndEnter} className="mt-5 space-y-3.5">
                <div className="flex items-center gap-2 text-[#1E5E42]">
                  <KeyRound className="h-4 w-4" />
                  <h2 className="text-base font-bold">Private Access ({t.brand.name})</h2>
                </div>
                <p className="text-xs leading-relaxed text-[#5A6D62]">
                  Optional: Set a local 4-digit PIN for future access from the weather screen, or continue privately right away.
                </p>
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={4}
                  value={pinInput}
                  onChange={(e) => {
                    setPinError("");
                    setPinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
                  }}
                  placeholder="Optional 4-digit PIN"
                  className="w-full rounded-xl border border-[#CBE6D6] bg-[#F2F9F5] px-4 py-2.5 text-sm text-[#15221B] focus:border-[#1E5E42] focus:outline-none"
                />
                {pinInput.length > 0 && (
                  <input
                    type="password"
                    inputMode="numeric"
                    maxLength={4}
                    value={confirmPinInput}
                    onChange={(e) => {
                      setPinError("");
                      setConfirmPinInput(e.target.value.replace(/\D/g, "").slice(0, 4));
                    }}
                    placeholder="Confirm 4-digit PIN"
                    className="w-full rounded-xl border border-[#CBE6D6] bg-[#F2F9F5] px-4 py-2.5 text-sm text-[#15221B] focus:border-[#1E5E42] focus:outline-none"
                  />
                )}
                {pinError && <p className="text-xs font-medium text-red-600">{pinError}</p>}
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#1E5E42] py-3 text-sm font-bold text-white hover:bg-[#267350] cursor-pointer"
                >
                  {pinInput.length > 0 ? "Save PIN & Continue" : "Continue Privately"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
  }

  return <>{children}</>;
}
