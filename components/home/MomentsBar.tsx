import { PlusCircle } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { COLORS } from '@/constants/colors';
import { CURRENT_USER, USERS } from '@/constants/dummy-data';

const moments = [CURRENT_USER, ...USERS.slice(1, 8)];

export function MomentsBar() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {moments.map((user, index) => (
        <Pressable key={user.id} style={styles.item}>
          <View style={styles.avatarWrapper}>
            <Avatar size="lg" alt={user.name} style={{ width: 56, height: 56, borderRadius: 28 }}>
              <Avatar.Fallback
                className="text-sm font-semibold"
                style={{ backgroundColor: user.avatarColor }}
              >
                {user.initials}
              </Avatar.Fallback>
            </Avatar>
            {/* Ring */}
            <View
              style={[
                styles.ring,
                {
                  borderColor: index === 0 ? COLORS.surface : COLORS.primary,
                },
              ]}
            />
            {/* Add badge for current user */}
            {index === 0 && (
              <View style={styles.addBadge}>
                <PlusCircle size={14} color={COLORS.background} fill={COLORS.primary} />
              </View>
            )}
          </View>
          <Text style={styles.name} numberOfLines={1}>
            {index === 0 ? 'Your Story' : user.name.split(' ')[0]}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  item: {
    alignItems: 'center',
    gap: 6,
    width: 64,
  },
  avatarWrapper: {
    position: 'relative',
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    top: -3,
    left: -3,
    right: -3,
    bottom: -3,
    borderRadius: 32,
    borderWidth: 2,
  },
  addBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: COLORS.background,
    borderRadius: 10,
    padding: 1,
  },
  name: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    textAlign: 'center',
  },
});
