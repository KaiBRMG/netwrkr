import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { COLORS } from '@/constants/colors';
import { Chat, USERS } from '@/constants/dummy-data';

interface ChatItemProps {
  chat: Chat;
}

export function ChatItem({ chat }: ChatItemProps) {
  const user = USERS.find((u) => u.id === chat.userId) ?? USERS[0];

  return (
    <Pressable style={styles.container}>
      {/* Avatar with online indicator */}
      <View style={styles.avatarWrapper}>
        <Avatar size="md" alt={user.name} style={{ width: 48, height: 48, borderRadius: 24 }}>
          <Avatar.Fallback
            className="font-semibold"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.initials}
          </Avatar.Fallback>
        </Avatar>
        <View style={styles.onlineDot} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.time}>{chat.timeAgo}</Text>
        </View>

        {/* Gig badge */}
        {chat.isGigChat && chat.gigTitle && (
          <View style={styles.gigBadge}>
            <Text style={styles.gigBadgeText}>{chat.gigTitle}</Text>
          </View>
        )}

        <Text style={[styles.lastMessage, chat.unread > 0 && styles.lastMessageUnread]} numberOfLines={1}>
          {chat.lastMessage}
        </Text>
      </View>

      {/* Unread badge */}
      {chat.unread > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadCount}>{chat.unread}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  avatarWrapper: {
    position: 'relative',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  content: {
    flex: 1,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
  },
  time: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  gigBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,186,0,0.15)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,186,0,0.3)',
  },
  gigBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.primary,
    fontFamily: 'GoogleSans',
  },
  lastMessage: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  lastMessageUnread: {
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadCount: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.background,
    fontFamily: 'GoogleSans',
  },
});
