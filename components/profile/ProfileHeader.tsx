import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { Button } from 'heroui-native/button';
import { Edit3 } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { User } from '@/constants/dummy-data';

interface ProfileHeaderProps {
  user: User;
  isCurrentUser?: boolean;
}

export function ProfileHeader({ user, isCurrentUser }: ProfileHeaderProps) {
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.avatarWrapper}>
        <Avatar alt={user.name} style={{ width: 88, height: 88, borderRadius: 44 }}>
          <Avatar.Fallback
            className="text-2xl font-bold"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.initials}
          </Avatar.Fallback>
        </Avatar>
        {/* Trust badge */}
        <View style={styles.trustBadge}>
          <Text style={styles.trustBadgeText}>{user.trustScore}</Text>
        </View>
      </View>

      {/* Name + username */}
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.username}>@{user.username}</Text>

      {/* Bio */}
      <Text style={styles.bio}>{user.bio}</Text>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{user.completedGigs}</Text>
          <Text style={styles.statLabel}>Completed Gigs</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={[styles.statNumber, { color: COLORS.primary }]}>{user.trustScore}</Text>
          <Text style={styles.statLabel}>Trust Score</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{user.skills.length}</Text>
          <Text style={styles.statLabel}>Skills</Text>
        </View>
      </View>

      {/* Edit button */}
      {isCurrentUser && (
        <Button variant="secondary" size="sm" className="mt-4" style={styles.editBtn}>
          <Edit3 size={14} color={COLORS.textPrimary} />
          <Button.Label className="ml-1">Edit Profile</Button.Label>
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  trustBadge: {
    position: 'absolute',
    bottom: -2,
    right: -4,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  trustBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.background,
    fontFamily: 'GoogleSans',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
    marginBottom: 2,
  },
  username: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    marginBottom: 10,
  },
  bio: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 10,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  stat: {
    alignItems: 'center',
    gap: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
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
    height: 28,
    backgroundColor: COLORS.cardBorder,
  },
  editBtn: {
    paddingHorizontal: 20,
  },
});
