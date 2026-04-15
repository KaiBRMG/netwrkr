import React, { useEffect } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Avatar } from 'heroui-native/avatar';
import { Button } from 'heroui-native/button';
import { ListGroup } from 'heroui-native/list-group';
import { Separator } from 'heroui-native/separator';
import { BarChart2, ChevronRight, Settings, Users, Wallet } from 'lucide-react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useProfileDrawer } from '@/components/ProfileDrawerContext';
import { COLORS } from '@/constants/colors';
import { CURRENT_USER } from '@/constants/dummy-data';

const DRAWER_WIDTH = Dimensions.get('window').width * 0.82;

const MENU_ITEMS = [
  { id: 'settings', label: 'Settings', description: 'App preferences & privacy', icon: Settings },
  { id: 'communities', label: 'Communities', description: 'Groups you belong to', icon: Users },
  { id: 'analytics', label: 'Analytics', description: 'Your performance insights', icon: BarChart2 },
  { id: 'wallet', label: 'Wallet', description: 'Earnings & payments', icon: Wallet },
];

export function ProfileDrawer() {
  const { isOpen, open, close } = useProfileDrawer();
  const insets = useSafeAreaInsets();

  const edgeSwipeGesture = Gesture.Pan()
    .activeOffsetX(12)
    .failOffsetY([-12, 12])
    .runOnJS(true)
    .onEnd((e) => {
      if (e.translationX > 40 || e.velocityX > 300) {
        open();
      }
    });

  const closeSwipeGesture = Gesture.Pan()
    .activeOffsetX(-12)
    .failOffsetY([-12, 12])
    .runOnJS(true)
    .onEnd((e) => {
      if (e.translationX < -60 || e.velocityX < -300) {
        close();
      }
    });

  const translateX = useSharedValue(-DRAWER_WIDTH);
  const backdropOpacity = useSharedValue(0);

  useEffect(() => {
    translateX.value = withSpring(isOpen ? 0 : -DRAWER_WIDTH, {
      damping: 24,
      stiffness: 280,
      mass: 0.8,
    });
    backdropOpacity.value = withTiming(isOpen ? 1 : 0, { duration: 220 });
  }, [isOpen]);

  const drawerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
    pointerEvents: backdropOpacity.value > 0 ? 'auto' : 'none',
  }));

  if (!isOpen && translateX.value === -DRAWER_WIDTH) {
    // Still render but invisible so animation can trigger
  }

  return (
    <>
      {/* Left edge detector for open swipe */}
      {!isOpen && (
        <GestureDetector gesture={edgeSwipeGesture}>
          <View style={styles.edgeDetector} />
        </GestureDetector>
      )}

      {/* Backdrop */}
      <Animated.View
        style={[styles.backdrop, backdropStyle]}
        pointerEvents={isOpen ? 'auto' : 'none'}
      >
        <Pressable style={StyleSheet.absoluteFillObject} onPress={close} />
      </Animated.View>

      {/* Drawer */}
      <GestureDetector gesture={closeSwipeGesture}>
      <Animated.View style={[styles.drawer, drawerStyle, { paddingTop: insets.top + 16 }]}>
        {/* Profile section */}
        <View style={styles.profileSection}>
          <Avatar
            size="lg"
            alt={CURRENT_USER.name}
            style={{ width: 72, height: 72, borderRadius: 36 }}
            className="mb-4"
          >
            <Avatar.Fallback
              className="text-xl font-semibold"
              style={{ backgroundColor: CURRENT_USER.avatarColor }}
            >
              {CURRENT_USER.initials}
            </Avatar.Fallback>
          </Avatar>

          <Text style={styles.name}>{CURRENT_USER.name}</Text>
          <Text style={styles.username}>@{CURRENT_USER.username}</Text>
          <Text style={styles.bio} numberOfLines={3}>
            {CURRENT_USER.bio}
          </Text>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNumber}>{CURRENT_USER.completedGigs}</Text>
              <Text style={styles.statLabel}>Gigs</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={[styles.statNumber, { color: COLORS.primary }]}>
                {CURRENT_USER.trustScore}
              </Text>
              <Text style={styles.statLabel}>Trust</Text>
            </View>
          </View>

          <Button
            variant="secondary"
            size="sm"
            className="mt-4 w-full"
            onPress={() => {
              close();
              router.push('/profile' as any);
            }}
          >
            <Button.Label>View Profile</Button.Label>
          </Button>
        </View>

        <Separator className="my-2 mx-4" />

        {/* Menu */}
        <View style={styles.menuSection}>
          <ListGroup variant="transparent">
            {MENU_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.id}>
                  <ListGroup.Item onPress={() => {}}>
                    <ListGroup.ItemPrefix>
                      <View style={styles.iconContainer}>
                        <Icon size={18} color={COLORS.primary} />
                      </View>
                    </ListGroup.ItemPrefix>
                    <ListGroup.ItemContent>
                      <ListGroup.ItemTitle>{item.label}</ListGroup.ItemTitle>
                      <ListGroup.ItemDescription>{item.description}</ListGroup.ItemDescription>
                    </ListGroup.ItemContent>
                    <ListGroup.ItemSuffix>
                      <ChevronRight size={16} color={COLORS.textSecondary} />
                    </ListGroup.ItemSuffix>
                  </ListGroup.Item>
                  {index < MENU_ITEMS.length - 1 && <Separator className="mx-4" />}
                </React.Fragment>
              );
            })}
          </ListGroup>
        </View>

        {/* Version */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <Text style={styles.version}>netwrkr v1.0.0</Text>
        </View>
      </Animated.View>
      </GestureDetector>
    </>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.6)',
    zIndex: 49,
  },
  edgeDetector: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 20,
    zIndex: 48,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: COLORS.surface,
    zIndex: 50,
    elevation: 50,
    borderRightWidth: 1,
    borderRightColor: COLORS.cardBorder,
  },
  profileSection: {
    paddingHorizontal: 20,
    paddingBottom: 16,
    alignItems: 'flex-start',
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
    marginBottom: 2,
  },
  username: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    marginBottom: 8,
  },
  bio: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    lineHeight: 18,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginTop: 4,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: COLORS.cardBorder,
  },
  menuSection: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  iconContainer: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,186,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  version: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    opacity: 0.5,
  },
});
