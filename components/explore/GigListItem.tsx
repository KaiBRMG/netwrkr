import { StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { ListGroup } from 'heroui-native/list-group';
import { Separator } from 'heroui-native/separator';
import { ChevronRight, MapPin, Zap } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { CATEGORY_COLORS, Gig } from '@/constants/dummy-data';

interface GigListItemProps {
  gig: Gig;
  isLast?: boolean;
}

export function GigListItem({ gig, isLast }: GigListItemProps) {
  const catColor = CATEGORY_COLORS[gig.category] ?? COLORS.sage;
  const firstLetter = gig.category[0];

  return (
    <>
      <ListGroup.Item onPress={() => {}}>
        <ListGroup.ItemPrefix>
          <Avatar size="sm" alt={gig.category} style={{ width: 40, height: 40, borderRadius: 12 }}>
            <Avatar.Fallback
              className="font-semibold text-sm"
              style={{ backgroundColor: catColor + '33', borderRadius: 12 }}
            >
              <Text style={{ color: catColor, fontWeight: '700', fontSize: 14 }}>
                {firstLetter}
              </Text>
            </Avatar.Fallback>
          </Avatar>
        </ListGroup.ItemPrefix>

        <ListGroup.ItemContent>
          <View style={styles.titleRow}>
            <ListGroup.ItemTitle>{gig.title}</ListGroup.ItemTitle>
            {gig.isUrgent && (
              <View style={styles.urgentBadge}>
                <Zap size={9} color="#fff" fill="#fff" />
              </View>
            )}
          </View>
          <View style={styles.metaRow}>
            <Text style={[styles.pay, { color: COLORS.primary }]}>{gig.pay}</Text>
            <View style={styles.distRow}>
              <MapPin size={10} color={COLORS.textSecondary} />
              <Text style={styles.dist}>{gig.distance}</Text>
            </View>
          </View>
        </ListGroup.ItemContent>

        <ListGroup.ItemSuffix>
          <ChevronRight size={16} color={COLORS.textSecondary} />
        </ListGroup.ItemSuffix>
      </ListGroup.Item>
      {!isLast && <Separator className="mx-4" />}
    </>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  urgentBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 2,
  },
  pay: {
    fontSize: 13,
    fontWeight: '600',
    fontFamily: 'GoogleSans',
  },
  distRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  dist: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
});
