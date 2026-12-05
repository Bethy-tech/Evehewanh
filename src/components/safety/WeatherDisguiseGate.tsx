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
  if (icon === "sun") return <Sun className={cn(className, "text-amber-200")} aria-hidden="true" />;
  if (icon === "cloud-sun")
    return <CloudSun className={cn(className, "text-sky-100")} aria-hidden="true" />;
  if (icon === "rain")
    return <CloudRain className={cn(className, "text-sky-100")} aria-hidden="true" />;
  return <Cloud className={cn(className, "text-slate-100")} aria-hidden="true" />;
}

function WeatherDetail({
  icon,
  label,
  value,
  progress,
  tint,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  progress?: number;
  tint: string;
}) {
  const normalizedProgress = Math.max(0, Math.min(100, progress ?? 0));
  const indicatorStyle = progress === undefined
    ? undefined
    : {
        background: `conic-gradient(rgba(255,255,255,.88) ${normalizedProgress}%, rgba(255,255,255,.15) 0)`,
      };

  return (
    <article className="weather-glass flex min-w-0 flex-col items-center justify-between gap-3 rounded-2xl p-3 text-center sm:p-4 lg:flex-row lg:text-left">
      <div className="flex flex-col items-center gap-2 lg:flex-row">
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-full bg-white/10", tint)}>
          {icon}
        </span>
        <div className="min-w-0">
          <p className="text-[10px] text-white/60 sm:text-xs">{label}</p>
          <p className="mt-0.5 break-words text-xs font-semibold text-white sm:text-sm">{value}</p>
        </div>
      </div>
      {indicatorStyle && (
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full p-[3px]"
          style={indicatorStyle}
        >
          <span className="h-full w-full rounded-full border border-white/15 bg-[#183a57]" />
        </span>
      )}
    </article>
  );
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
  const isWarmWeather = /warm|clear|sunny/i.test(city.condition);
  const uvValue = Number(city.uvIndex.match(/\d+/)?.[0] ?? 0);
  const temperatureRange = Math.max(1, city.highC - city.lowC);
  const temperaturePosition = Math.max(
    0,
    Math.min(100, ((city.tempC - city.lowC) / temperatureRange) * 100)
  );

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
        data-weather-tone={isWarmWeather ? "warm" : "cool"}
        className="weather-disguise min-h-screen px-4 py-5 text-white sm:px-7 sm:py-8"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-28 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-sky-300/10 blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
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
          <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                <CloudSun className="h-6 w-6 text-sky-100" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold tracking-wide text-white">Weather</p>
                <p className="text-[11px] text-white/65">Ethiopia · Sample forecast</p>
              </div>
            </div>

            <div
              aria-label="Choose sample city"
              className="weather-glass flex w-full gap-1 overflow-x-auto rounded-full p-1 sm:w-auto"
            >
              {ETHIOPIA_WEATHER.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={idx === cityIndex}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    setCityIndex(idx);
                  }}
                  className={cn(
                    "min-h-10 shrink-0 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                    idx === cityIndex
                      ? "bg-white text-[#173653] shadow-sm"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </header>

          <main className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
            <section className="weather-hero relative min-h-[330px] overflow-hidden rounded-[2rem] p-6 sm:min-h-[390px] sm:p-9">
              <div aria-hidden="true" className="absolute -right-10 -top-14 h-64 w-64 rounded-full border border-white/10 bg-white/5" />
              <div aria-hidden="true" className="absolute right-8 top-2 h-48 w-48 rounded-full border border-white/10" />
              <div className="relative flex h-full min-h-[278px] flex-col justify-between sm:min-h-[314px]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/90">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {city.name}
                    </p>
                    <p className="mt-1 text-xs text-white/65">Sample conditions · Not live weather</p>
                  </div>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">
                    Today
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-6xl font-light leading-none tracking-[-0.06em] sm:text-8xl">
                      {city.tempC}
                      <span className="ml-1 align-top text-4xl sm:text-5xl">°</span>
                    </p>
                    <p className="mt-3 text-lg font-semibold text-white sm:text-xl">{city.condition}</p>
                    <p className="mt-1 text-sm text-white/70">Feels like {city.feelsLikeC}°</p>
                  </div>
                  <div className="weather-icon-drift relative mr-1 flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-white/10 shadow-[0_0_70px_rgba(255,255,255,0.12)] sm:mr-5 sm:h-40 sm:w-40">
                    <div className="absolute inset-2 rounded-full border border-white/15" />
                    <WeatherIcon
                      icon={city.hourly[0].icon}
                      className="h-16 w-16 text-amber-200 sm:h-24 sm:w-24"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-white/75">
                    <span>Low {city.lowC}°</span>
                    <span>High {city.highC}°</span>
                  </div>
                  <div className="relative mt-2 h-1.5 rounded-full bg-gradient-to-r from-sky-300/70 via-white/75 to-amber-200/85">
                    <div
                      className="absolute top-1/2 h-3 w-3 rounded-full border-2 border-white bg-[#173653] shadow-md"
                      style={{
                        left: `${temperaturePosition}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section aria-label="Weather details" className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              <WeatherDetail
                icon={<Droplets className="h-4 w-4" aria-hidden="true" />}
                label="Humidity"
                value={`${city.humidityPct}%`}
                progress={city.humidityPct}
                tint="text-sky-200"
              />
              <WeatherDetail
                icon={<Wind className="h-4 w-4" aria-hidden="true" />}
                label="Wind"
                value={`${city.windKmh} km/h`}
                tint="text-cyan-100"
              />
              <WeatherDetail
                icon={<Sun className="h-4 w-4" aria-hidden="true" />}
                label="UV index"
                value={city.uvIndex}
                progress={Math.min(uvValue * 10, 100)}
                tint="text-amber-200"
              />
            </section>
          </main>

          <section aria-labelledby="hourly-title" className="weather-glass mt-4 rounded-[1.75rem] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="hourly-title" className="text-sm font-semibold tracking-wide text-white">Hourly forecast</h2>
              <span className="text-[10px] uppercase tracking-[0.14em] text-white/55">Sample data</span>
            </div>
            <div className="weather-forecast-scroll mt-4 flex gap-3 overflow-x-auto pb-1">
              {city.hourly.map((slot) => (
                <div
                  key={slot.time}
                  className="weather-forecast-card flex min-w-[72px] flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3"
                >
                  <span className="text-xs text-white/65">{slot.time}</span>
                  <WeatherIcon icon={slot.icon} className="h-6 w-6" />
                  <span className="text-sm font-semibold text-white">{slot.tempC}°</span>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="weekly-title" className="weather-glass mt-4 rounded-[1.75rem] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 id="weekly-title" className="text-sm font-semibold tracking-wide text-white">5-day forecast</h2>
              <span className="text-xs text-white/55">High / low</span>
            </div>
            <div className="weather-forecast-scroll mt-4 flex gap-3 overflow-x-auto pb-1">
              {city.weekly.map((day) => (
                <article
                  key={day.day}
                  className="weather-forecast-card min-w-[150px] flex-1 rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <p className="text-xs font-semibold text-white/85">{day.day}</p>
                  <WeatherIcon icon={day.icon} className="my-4 h-6 w-6" />
                  <p className="min-h-8 text-[11px] leading-snug text-white/65">{day.condition}</p>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {day.highC}° <span className="font-normal text-white/55">/ {day.lowC}°</span>
                  </p>
                </article>
              ))}
            </div>
          </section>

          <p className="pb-2 pt-5 text-center text-[11px] text-white/55">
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
