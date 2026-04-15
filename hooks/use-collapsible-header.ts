import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

export const TOPBAR_CONTENT_HEIGHT = 56;

export function useTopBarHeight() {
  const insets = useSafeAreaInsets();
  return insets.top + TOPBAR_CONTENT_HEIGHT;
}

export function useCollapsibleHeader() {
  const headerHeight = useTopBarHeight();
  const translateY = useSharedValue(0);
  const prevScrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const y = event.contentOffset.y;
      if (y <= 0) {
        translateY.value = 0;
        prevScrollY.value = y;
        return;
      }
      const diff = y - prevScrollY.value;
      prevScrollY.value = y;
      const next = translateY.value - diff;
      translateY.value = Math.max(Math.min(next, 0), -headerHeight);
    },
  });

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return { scrollHandler, headerAnimatedStyle, headerHeight };
}
