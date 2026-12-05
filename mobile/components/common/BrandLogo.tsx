import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Palette } from '@/constants/theme';

export function BrandLogo({ size = 40 }: { size?: number }) {
  return (
    <View
      style={[
        styles.wrap,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 1.5,
          borderColor: Palette.lavenderBorder,
        },
      ]}
    >
      <Image
        source={require('../../assets/images/eve-logo.jpg')}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.lavenderSoft,
  },
});
