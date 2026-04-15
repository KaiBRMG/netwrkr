import { StyleSheet, Text, View } from 'react-native';
import { MapPin, Navigation } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';

const FAKE_PINS = [
  { id: 'p1', x: '20%', y: '35%', color: COLORS.primary, label: 'Yard Work' },
  { id: 'p2', x: '55%', y: '20%', color: COLORS.amber, label: 'Mechanic' },
  { id: 'p3', x: '70%', y: '55%', color: '#3B82F6', label: 'Plumber' },
  { id: 'p4', x: '35%', y: '65%', color: '#6D9773', label: 'Tutoring' },
  { id: 'p5', x: '80%', y: '30%', color: '#9B59B6', label: 'Electrician' },
];

// Dot grid row
function DotRow({ count }: { count: number }) {
  return (
    <View style={styles.dotRow}>
      {Array.from({ length: count }).map((_, i) => (
        <View key={i} style={styles.dot} />
      ))}
    </View>
  );
}

export function GigMapView() {
  return (
    <View style={styles.container}>
      {/* Grid pattern */}
      <View style={StyleSheet.absoluteFillObject}>
        {Array.from({ length: 14 }).map((_, i) => (
          <DotRow key={i} count={20} />
        ))}
      </View>

      {/* Subtle grid lines */}
      <View style={styles.gridLines} />

      {/* Center location dot */}
      <View style={styles.centerDot}>
        <View style={styles.centerDotInner} />
        <View style={styles.centerDotPulse} />
      </View>

      {/* Fake gig pins */}
      {FAKE_PINS.map((pin) => (
        <View key={pin.id} style={[styles.pin, { left: pin.x as any, top: pin.y as any }]}>
          <View style={[styles.pinDot, { backgroundColor: pin.color }]}>
            <MapPin size={10} color="#fff" fill="#fff" />
          </View>
          <View style={[styles.pinLabel, { backgroundColor: pin.color }]}>
            <Text style={styles.pinLabelText}>{pin.label}</Text>
          </View>
        </View>
      ))}

      {/* Map label */}
      <View style={styles.mapLabel}>
        <Navigation size={12} color={COLORS.textSecondary} />
        <Text style={styles.mapLabelText}>Live Gig Map</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 240,
    marginHorizontal: 16,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    position: 'relative',
  },
  dotRow: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  dot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: 'rgba(109,151,115,0.15)',
  },
  gridLines: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  centerDot: {
    position: 'absolute',
    top: '45%',
    left: '48%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerDotInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.primary,
    borderWidth: 2.5,
    borderColor: COLORS.background,
    zIndex: 2,
  },
  centerDotPulse: {
    position: 'absolute',
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,186,0,0.2)',
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: COLORS.background,
  },
  pinLabel: {
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginTop: 2,
  },
  pinLabelText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#fff',
    fontFamily: 'GoogleSans',
  },
  mapLabel: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(12,59,46,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  mapLabelText: {
    fontSize: 10,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
});
