import '../globals.css';
import { Stack } from 'expo-router';
import { HeroUINativeProvider } from 'heroui-native/provider';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Uniwind } from 'uniwind';
import { ProfileDrawerProvider } from '@/components/ProfileDrawerContext';
import { ProfileDrawer } from '@/components/ProfileDrawer';

Uniwind.setTheme('dark');

SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    GoogleSans: require('../assets/fonts/GoogleSans-VariableFont_GRAD,opsz,wght.ttf'),
    'GoogleSans-Italic': require('../assets/fonts/GoogleSans-Italic-VariableFont_GRAD,opsz,wght.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider>
        <ProfileDrawerProvider>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="notifications" options={{ headerShown: false }} />
            <Stack.Screen name="profile" options={{ headerShown: false }} />
          </Stack>
          <ProfileDrawer />
          <StatusBar style="light" />
        </ProfileDrawerProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}
