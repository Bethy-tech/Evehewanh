import React, { useRef } from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useAppState } from '@/hooks/useAppState';

const DOUBLE_TAP_WINDOW_MS = 320;
const DOUBLE_TAP_MAX_DISTANCE = 32;

/**
 * Observes taps passively across the entire app shell without blocking
 * ScrollViews or normal single-tap controls. Two quick taps anywhere outside
 * an active text input trigger Quick Exit immediately.
 */
export function QuickExitWrapper({ children }: { children: React.ReactNode }) {
  const { canTriggerDoubleTapExit, triggerQuickExit } = useAppState();
  const lastTapRef = useRef<{ time: number; x: number; y: number } | null>(null);

  const handleTapCoordinate = (x: number, y: number, isTextInputTarget = false) => {
    if (isTextInputTarget || !canTriggerDoubleTapExit()) {
      lastTapRef.current = null;
      return;
    }

    const now = Date.now();
    const prev = lastTapRef.current;

    if (prev) {
      const dt = now - prev.time;
      const dx = Math.abs(x - prev.x);
      const dy = Math.abs(y - prev.y);
      if (dt <= DOUBLE_TAP_WINDOW_MS && dx <= DOUBLE_TAP_MAX_DISTANCE && dy <= DOUBLE_TAP_MAX_DISTANCE) {
        lastTapRef.current = null;
        triggerQuickExit();
        return;
      }
    }

    lastTapRef.current = { time: now, x, y };
  };

  return (
    <View
      style={styles.container}
      onTouchStart={(e) => {
        if (e.nativeEvent.touches.length !== 1) return;
        handleTapCoordinate(e.nativeEvent.pageX, e.nativeEvent.pageY);
      }}
      {...(Platform.OS === 'web'
        ? {
            // Observe desktop mouse double-clicks cleanly without interfering with inputs
            onMouseDown: (e: { clientX: number; clientY: number; target?: unknown }) => {
              const tag = (e.target as { tagName?: string } | undefined)?.tagName;
              const isInput = tag === 'INPUT' || tag === 'TEXTAREA';
              handleTapCoordinate(e.clientX, e.clientY, isInput);
            },
          }
        : {})}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
