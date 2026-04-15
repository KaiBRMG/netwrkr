import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import {
  Bell,
  Briefcase,
  Heart,
  Info,
  MessageCircle,
  UserPlus,
  Zap,
} from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { Notification, NotificationType, USERS } from '@/constants/dummy-data';

interface NotificationItemProps {
  notification: Notification;
}

type IconConfig = {
  icon: React.ElementType;
  bg: string;
  color: string;
};

const TYPE_CONFIG: Record<NotificationType, IconConfig> = {
  gig_request: { icon: Briefcase, bg: 'rgba(180,102,23,0.15)', color: COLORS.amber },
  gig_response: { icon: Zap, bg: 'rgba(180,102,23,0.15)', color: COLORS.amber },
  like: { icon: Heart, bg: 'rgba(255,186,0,0.12)', color: COLORS.primary },
  comment: { icon: MessageCircle, bg: 'rgba(109,151,115,0.15)', color: COLORS.sage },
  follow: { icon: UserPlus, bg: 'rgba(109,151,115,0.15)', color: COLORS.sage },
  system: { icon: Info, bg: 'rgba(255,255,255,0.07)', color: COLORS.textSecondary },
};

export function NotificationItem({ notification }: NotificationItemProps) {
  const config = TYPE_CONFIG[notification.type];
  const Icon = config.icon;
  const user = notification.userId ? USERS.find((u) => u.id === notification.userId) : undefined;

  return (
    <View
      style={[
        styles.container,
        notification.isHighPriority && styles.highPriority,
      ]}
    >
      {/* Left icon or avatar */}
      {user ? (
        <Avatar size="sm" alt={user?.name ?? 'User'} style={{ width: 42, height: 42, borderRadius: 21 }}>
          <Avatar.Fallback
            className="text-xs font-semibold"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.initials}
          </Avatar.Fallback>
        </Avatar>
      ) : (
        <View style={[styles.iconContainer, { backgroundColor: config.bg }]}>
          <Icon size={18} color={config.color} />
        </View>
      )}

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.text}>{notification.text}</Text>
        <Text style={styles.time}>{notification.timeAgo}</Text>
      </View>

      {/* High priority indicator */}
      {notification.isHighPriority && (
        <View style={styles.urgentDot} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  highPriority: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.amber,
    paddingLeft: 13,
    backgroundColor: 'rgba(180,102,23,0.05)',
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  text: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
    lineHeight: 20,
  },
  time: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  urgentDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.amber,
    marginTop: 6,
  },
});
