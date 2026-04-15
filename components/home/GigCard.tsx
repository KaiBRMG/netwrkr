import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { Button } from 'heroui-native/button';
import { Card } from 'heroui-native/card';
import { MapPin, Zap } from 'lucide-react-native';
import { CATEGORY_COLORS, Gig, USERS } from '@/constants/dummy-data';
import { COLORS as C } from '@/constants/colors';

interface GigCardProps {
  gig: Gig;
}

export function GigCard({ gig }: GigCardProps) {
  const poster = USERS.find((u) => u.id === gig.userId) ?? USERS[0];
  const catColor = CATEGORY_COLORS[gig.category] ?? C.sage;

  return (
    <Card
      className="mx-4 mb-3 rounded-3xl"
      style={[styles.card, { borderLeftColor: C.primary, borderLeftWidth: 3 }]}
    >
      <Card.Body>
        {/* Badges row */}
        <View style={styles.badgeRow}>
          <View style={styles.gigBadge}>
            <Text style={styles.gigBadgeText}>GIG</Text>
          </View>
          <View style={[styles.categoryBadge, { backgroundColor: catColor + '22' }]}>
            <Text style={[styles.categoryBadgeText, { color: catColor }]}>{gig.category}</Text>
          </View>
          {gig.isUrgent && (
            <View style={styles.urgentBadge}>
              <Zap size={10} color="#fff" fill="#fff" />
              <Text style={styles.urgentText}>URGENT</Text>
            </View>
          )}
          {gig.isRequest && (
            <View style={styles.requestBadge}>
              <Text style={styles.requestText}>REQUEST</Text>
            </View>
          )}
        </View>

        {/* Title */}
        <Text style={styles.title}>{gig.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {gig.description}
        </Text>

        {/* Pay + distance row */}
        <View style={styles.metaRow}>
          <Text style={styles.pay}>{gig.pay}</Text>
          <View style={styles.distanceRow}>
            <MapPin size={12} color={C.textSecondary} />
            <Text style={styles.distance}>{gig.distance}</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.posterRow}>
            <Avatar size="sm" alt={poster.name} style={{ width: 24, height: 24, borderRadius: 12 }}>
              <Avatar.Fallback
                className="text-xs"
                style={{ backgroundColor: poster.avatarColor }}
              >
                {poster.initials}
              </Avatar.Fallback>
            </Avatar>
            <Text style={styles.posterName}>{poster.name.split(' ')[0]}</Text>
          </View>

          <Button variant="secondary" size="sm" style={styles.applyBtn}>
            <Button.Label className="text-xs font-semibold">Apply</Button.Label>
          </Button>
        </View>
      </Card.Body>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.cardBorder,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 8,
  },
  gigBadge: {
    backgroundColor: C.primary,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  gigBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: C.background,
    fontFamily: 'GoogleSans',
    letterSpacing: 0.8,
  },
  categoryBadge: {
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    fontFamily: 'GoogleSans',
  },
  urgentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: C.amber,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  urgentText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'GoogleSans',
    letterSpacing: 0.5,
  },
  requestBadge: {
    backgroundColor: 'rgba(180,102,23,0.15)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: C.amber,
  },
  requestText: {
    fontSize: 10,
    fontWeight: '600',
    color: C.amber,
    fontFamily: 'GoogleSans',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: C.textPrimary,
    fontFamily: 'GoogleSans',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: C.textSecondary,
    fontFamily: 'GoogleSans',
    lineHeight: 18,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  pay: {
    fontSize: 15,
    fontWeight: '700',
    color: C.primary,
    fontFamily: 'GoogleSans',
  },
  distanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  distance: {
    fontSize: 12,
    color: C.textSecondary,
    fontFamily: 'GoogleSans',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  posterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  posterName: {
    fontSize: 12,
    color: C.textSecondary,
    fontFamily: 'GoogleSans',
  },
  applyBtn: {
    paddingHorizontal: 4,
  },
});
