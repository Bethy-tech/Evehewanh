import { Tabs } from 'expo-router';
import { BookOpen, FilePlus2, Home, MessageCircleHeart, UserRound } from 'lucide-react-native';
import React from 'react';
import { Platform } from 'react-native';
import { getFontFamily, Palette } from '@/constants/theme';
import { useAppState } from '@/hooks/useAppState';

export default function TabLayout() {
  const { settings, t } = useAppState();
  const lang = settings.language;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Palette.plum,
        tabBarInactiveTintColor: Palette.inkMuted,
        tabBarStyle: {
          backgroundColor: Palette.white,
          borderTopColor: Palette.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 84 : 66,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
        },
        tabBarLabelStyle: {
          fontFamily: getFontFamily(lang, 'semibold'),
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t.tabs.home,
          tabBarIcon: ({ color, size }) => <Home size={size ?? 22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: t.tabs.report,
          tabBarIcon: ({ color, size }) => <FilePlus2 size={size ?? 22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mimi"
        options={{
          title: t.tabs.mimi,
          tabBarIcon: ({ color, size }) => <MessageCircleHeart size={size ?? 22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="learn"
        options={{
          title: t.tabs.learn,
          tabBarIcon: ({ color, size }) => <BookOpen size={size ?? 22} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t.tabs.profile,
          tabBarIcon: ({ color, size }) => <UserRound size={size ?? 22} color={color} />,
        }}
      />
    </Tabs>
  );
}
