import {
  Cloud,
  CloudRain,
  CloudSun,
  Droplets,
  MapPin,
  Sun,
  Wind,
} from 'lucide-react-native';
import React, { useRef, useState } from 'react';
import {
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NEUTRAL_WEATHER_DATA } from '@/constants/regions';
import { Palette, Radii, Spacing } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

function WeatherGlyph({
  icon,
  size = 24,
  color = Palette.weatherBlue,
}: {
  icon: 'sun' | 'cloud-sun' | 'cloud' | 'rain';
  size?: number;
  color?: string;
}) {
  switch (icon) {
    case 'sun':
      return <Sun size={size} color="#D97706" />;
    case 'cloud-sun':
      return <CloudSun size={size} color={color} />;
    case 'rain':
      return <CloudRain size={size} color={Palette.weatherBlue} />;
    default:
      return <Cloud size={size} color={Palette.weatherMuted} />;
  }
}

/**
 * Neutral Quick-Exit weather destination.
 * Intentionally contains ZERO SheCanReach branding, icons, or safety text.
 * Discreetly returns to lock/app when user long-presses the city header (1.5s).
 */
export function NeutralWeatherScreen() {
  const { returnFromQuickExit } = useAppState();
  const [cityIndex, setCityIndex] = useState(0);
  const city = NEUTRAL_WEATHER_DATA[cityIndex];
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  const handleWeatherTap = (x: number, y: number) => {
    const now = Date.now();
    const prev = lastTapRef.current;
    if (
      prev &&
      now - prev.time <= 340 &&
      Math.abs(x - prev.x) <= 36 &&
      Math.abs(y - prev.y) <= 36
    ) {
      lastTapRef.current = null;
      returnFromQuickExit();
      return;
    }
    lastTapRef.current = { time: now, x, y };
  };

  return (
    <SafeAreaView
      style={styles.safe}
      onTouchStart={(e) => {
        if (e.nativeEvent.touches.length === 1) {
          handleWeatherTap(e.nativeEvent.pageX, e.nativeEvent.pageY);
        }
      }}
      {...(Platform.OS === 'web'
        ? {
            onMouseDown: (e: { clientX: number; clientY: number }) => {
              handleWeatherTap(e.clientX, e.clientY);
            },
          }
        : {})}
    >
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* City switcher chips (normal weather behavior) */}
        <View style={styles.cityRow}>
          {NEUTRAL_WEATHER_DATA.map((item, idx) => {
            const active = idx === cityIndex;
            return (
              <Pressable
                key={item.id}
                onPress={() => setCityIndex(idx)}
                style={[styles.cityChip, active && styles.cityChipActive]}
              >
                <Text style={[styles.cityChipText, active && styles.cityChipTextActive]}>
                  {item.name}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Main weather hero (long-press city title for 1.5s to return discreetly) */}
        <Pressable
          onLongPress={returnFromQuickExit}
          delayLongPress={1400}
          style={styles.heroCard}
        >
          <View style={styles.locationRow}>
            <MapPin size={18} color={Palette.weatherBlue} />
            <Text style={styles.cityTitle}>{city.name}</Text>
          </View>
          <Text style={styles.todaySub}>Today&apos;s Weather Overview</Text>

          <View style={styles.tempRow}>
            <CloudSun size={58} color={Palette.weatherBlue} />
            <Text style={styles.tempMain}>{city.currentTempC}°</Text>
          </View>

          <Text style={styles.conditionText}>{city.condition}</Text>
          <Text style={styles.highLowText}>
            H: {city.highC}°  •  L: {city.lowC}°  •  Feels like {city.feelsLikeC}°
          </Text>
        </Pressable>

        {/* Metrics strip */}
        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <Droplets size={18} color={Palette.weatherBlue} />
            <Text style={styles.metricValue}>{city.humidityPct}%</Text>
            <Text style={styles.metricLabel}>Humidity</Text>
          </View>
          <View style={styles.metricCard}>
            <Wind size={18} color={Palette.weatherBlue} />
            <Text style={styles.metricValue}>{city.windKmh} km/h</Text>
            <Text style={styles.metricLabel}>Wind</Text>
          </View>
          <View style={styles.metricCard}>
            <Sun size={18} color="#D97706" />
            <Text style={styles.metricValue}>{city.uvIndex}</Text>
            <Text style={styles.metricLabel}>UV Index</Text>
          </View>
        </View>

        {/* Hourly */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>Hourly Forecast</Text>
          <View style={styles.hourlyRow}>
            {city.hourly.map((slot) => (
              <View key={slot.time} style={styles.hourlyItem}>
                <Text style={styles.hourlyTime}>{slot.time}</Text>
                <WeatherGlyph icon={slot.icon} size={22} />
                <Text style={styles.hourlyTemp}>{slot.tempC}°</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 5-day general forecast */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeading}>5-Day General Forecast</Text>
          {city.weekly.map((day, idx) => (
            <View
              key={day.day}
              style={[
                styles.weeklyRow,
                idx < city.weekly.length - 1 && styles.weeklyBorder,
              ]}
            >
              <Text style={styles.weeklyDay}>{day.day}</Text>
              <View style={styles.weeklyConditionWrap}>
                <WeatherGlyph icon={day.icon} size={18} />
                <Text style={styles.weeklyCondition}>{day.condition}</Text>
              </View>
              <Text style={styles.weeklyTemps}>
                {day.highC}° / {day.lowC}°
              </Text>
            </View>
          ))}
        </View>

        <Text style={styles.footerText}>
          Local Forecast Summary • Updated Today
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Palette.weatherSkyTop,
  },
  scrollContent: {
    padding: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.xxxl,
  },
  cityRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'center',
  },
  cityChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255,255,255,0.65)',
    borderWidth: 1,
    borderColor: Palette.weatherBorder,
  },
  cityChipActive: {
    backgroundColor: Palette.weatherBlue,
    borderColor: Palette.weatherBlue,
  },
  cityChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: Palette.weatherMuted,
  },
  cityChipTextActive: {
    color: '#FFFFFF',
  },
  heroCard: {
    backgroundColor: Palette.weatherSkyCard,
    borderRadius: Radii.xl,
    padding: Spacing.xxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.weatherBorder,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  cityTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Palette.weatherInk,
  },
  todaySub: {
    fontSize: 13,
    color: Palette.weatherMuted,
    marginTop: 4,
  },
  tempRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.md,
  },
  tempMain: {
    fontSize: 56,
    fontWeight: '300',
    color: Palette.weatherInk,
  },
  conditionText: {
    fontSize: 18,
    fontWeight: '600',
    color: Palette.weatherInk,
  },
  highLowText: {
    fontSize: 13,
    color: Palette.weatherMuted,
    marginTop: 4,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  metricCard: {
    flex: 1,
    backgroundColor: Palette.weatherSkyCard,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Palette.weatherBorder,
    gap: 4,
  },
  metricValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Palette.weatherInk,
  },
  metricLabel: {
    fontSize: 12,
    color: Palette.weatherMuted,
  },
  sectionCard: {
    backgroundColor: Palette.weatherSkyCard,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Palette.weatherBorder,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: Palette.weatherMuted,
    marginBottom: Spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  hourlyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hourlyItem: {
    alignItems: 'center',
    gap: 8,
  },
  hourlyTime: {
    fontSize: 12,
    color: Palette.weatherMuted,
  },
  hourlyTemp: {
    fontSize: 15,
    fontWeight: '600',
    color: Palette.weatherInk,
  },
  weeklyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  weeklyBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEF3F8',
  },
  weeklyDay: {
    width: 82,
    fontSize: 14,
    fontWeight: '600',
    color: Palette.weatherInk,
  },
  weeklyConditionWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  weeklyCondition: {
    fontSize: 13,
    color: Palette.weatherMuted,
  },
  weeklyTemps: {
    fontSize: 14,
    fontWeight: '600',
    color: Palette.weatherInk,
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    color: Palette.weatherMuted,
    marginTop: Spacing.sm,
  },
});
