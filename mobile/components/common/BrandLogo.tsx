import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import { Palette } from '@/constants/theme';

export function BrandLogo({ size = 40 }: { size?: number }) {
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Circle cx="32" cy="32" r="32" fill={Palette.plum} />
        <Circle cx="32" cy="32" r="24" fill="none" stroke={Palette.lavenderSoft} strokeOpacity={0.28} strokeWidth="1.5" />
        {/* Protective open arch / reaching hands motif */}
        <Path
          d="M19 37C19 26.5 25 20 32 20C39 20 45 26.5 45 37"
          fill="none"
          stroke={Palette.lavenderSoft}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Warm coral rising spark / heart-shield center */}
        <Path
          d="M32 27C28.8 27 26.5 29.4 26.5 32.3C26.5 36.8 32 41.5 32 41.5C32 41.5 37.5 36.8 37.5 32.3C37.5 29.4 35.2 27 32 27Z"
          fill={Palette.coral}
        />
        {/* Grounding base line */}
        <Path
          d="M22 46H42"
          stroke={Palette.lavenderSoft}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeOpacity={0.85}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
