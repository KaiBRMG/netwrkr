import { ScrollView, StyleSheet, Text, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Separator } from 'heroui-native/separator';
import { ArrowLeft, CheckCheck } from 'lucide-react-native';
import { router } from 'expo-router';
import { NotificationItem } from '@/components/notifications/NotificationItem';
import { COLORS } from '@/constants/colors';
import { NOTIFICATIONS } from '@/constants/dummy-data';

const highPriority = NOTIFICATIONS.filter((n) => n.isHighPriority);
const other = NOTIFICATIONS.filter((n) => !n.isHighPriority);

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={22} color={COLORS.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Notifications</Text>
        <Pressable style={styles.markAllBtn}>
          <CheckCheck size={20} color={COLORS.textSecondary} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* High priority section */}
        {highPriority.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionBadge}>
                <Text style={styles.sectionBadgeText}>HIGH PRIORITY</Text>
              </View>
              <View style={[styles.countBadge, { backgroundColor: COLORS.amber }]}>
                <Text style={styles.countText}>{highPriority.length}</Text>
              </View>
            </View>

            {highPriority.map((notif, index) => (
              <View key={notif.id}>
                <NotificationItem notification={notif} />
                {index < highPriority.length - 1 && (
                  <Separator style={{ marginLeft: 70 }} />
                )}
              </View>
            ))}
          </>
        )}

        <Separator className="my-2" />

        {/* Other section */}
        {other.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Other</Text>
            </View>

            {other.map((notif, index) => (
              <View key={notif.id}>
                <NotificationItem notification={notif} />
                {index < other.length - 1 && <Separator style={{ marginLeft: 70 }} />}
              </View>
            ))}
          </>
        )}

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  backBtn: {
    width: 36,
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
  },
  markAllBtn: {
    width: 36,
    alignItems: 'flex-end',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionBadge: {
    backgroundColor: COLORS.amber,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  sectionBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
    fontFamily: 'GoogleSans',
    letterSpacing: 0.5,
  },
  countBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  countText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'GoogleSans',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  bottomPad: {
    height: 40,
  },
});
