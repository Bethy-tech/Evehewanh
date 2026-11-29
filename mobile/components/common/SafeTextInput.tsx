import React from 'react';
import { TextInput, type TextInputProps } from 'react-native';
import { getScaledTextStyle, Palette } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

/**
 * Drop-in TextInput that pauses the global double-tap Quick Exit gesture
 * whenever the user focuses or actively types in an input field.
 */
export function SafeTextInput({
  onFocus,
  onBlur,
  onChangeText,
  style,
  placeholderTextColor,
  ...rest
}: TextInputProps) {
  const { registerTypingFocus, notifyTypingActivity, settings } = useAppState();
  const baseFont = getScaledTextStyle(15, settings.language, settings.fontScale, 'regular');

  return (
    <TextInput
      {...rest}
      placeholderTextColor={placeholderTextColor ?? Palette.inkMuted}
      style={[baseFont, { color: Palette.ink }, style]}
      onFocus={(e) => {
        registerTypingFocus(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        registerTypingFocus(false);
        onBlur?.(e);
      }}
      onChangeText={(text) => {
        notifyTypingActivity();
        onChangeText?.(text);
      }}
    />
  );
}
