import { Bell } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useProfileDrawer } from '@/components/ProfileDrawerContext';
import { COLORS } from '@/constants/colors';
import { CURRENT_USER } from '@/constants/dummy-data';

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  rightElement?: React.ReactNode;
}

export function TopBar({ title, showBack, rightElement }: TopBarProps) {
  const { open } = useProfileDrawer();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 8 }]}>
      {/* Left: Avatar */}
      <Pressable onPress={open} style={styles.avatarBtn}>
        <Avatar size="sm" alt={CURRENT_USER.name}>
          <Avatar.Fallback
            style={{ backgroundColor: CURRENT_USER.avatarColor }}
            className="text-xs font-semibold"
          >
            {CURRENT_USER.initials}
          </Avatar.Fallback>
        </Avatar>
      </Pressable>

      {/* Center: wordmark or title */}
      <Text style={styles.wordmark}>{title ?? 'netwrkr'}</Text>

      {/* Right */}
      <View style={styles.rightSlot}>
        {rightElement ?? (
          <Pressable
            onPress={() => router.push('/notifications' as any)}
            style={styles.bellBtn}
          >
            <Bell size={22} color={COLORS.textSecondary} />
            {/* Notification dot */}
            <View style={styles.notifDot} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: COLORS.background,
  },
  avatarBtn: {
    width: 36,
  },
  wordmark: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.primary,
    fontFamily: 'GoogleSans',
    letterSpacing: -0.5,
  },
  rightSlot: {
    width: 36,
    alignItems: 'flex-end',
  },
  bellBtn: {
    position: 'relative',
  },
  notifDot: {
    position: 'absolute',
    top: -1,
    right: -1,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
    borderWidth: 1.5,
    borderColor: COLORS.background,
  },
});
