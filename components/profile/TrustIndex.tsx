import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Star } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';

const AnimatedPath = Animated.createAnimatedComponent(Path);

const CX = 100;
const CY = 100;
const RADIUS = 72;
const STROKE_WIDTH = 12;
const CIRCUMFERENCE = Math.PI * RADIUS; // half circle arc length

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(startDeg: number, endDeg: number) {
  const start = polarToCartesian(CX, CY, RADIUS, startDeg);
  const end = polarToCartesian(CX, CY, RADIUS, endDeg);
  const largeArc = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end.x} ${end.y}`;
}

// Track: 180° → 360°
const TRACK_PATH = describeArc(180, 360);

function getLabel(score: number) {
  if (score >= 76) return { label: 'Highly Trusted', color: COLORS.sage };
  if (score >= 51) return { label: 'Trusted', color: COLORS.primary };
  if (score >= 26) return { label: 'Neutral', color: COLORS.textSecondary };
  return { label: 'Low Trust', color: '#EF4444' };
}

interface TrustIndexProps {
  score: number;
  reviewCount?: number;
  avgRating?: number;
}

export function TrustIndex({ score, reviewCount = 47, avgRating = 4.6 }: TrustIndexProps) {
  const dashOffset = useSharedValue(CIRCUMFERENCE);
  const { label, color } = getLabel(score);

  useEffect(() => {
    dashOffset.value = withTiming(CIRCUMFERENCE * (1 - score / 100), {
      duration: 1200,
    });
  }, [score]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: dashOffset.value,
  }));

  const starCount = Math.round(avgRating);

  return (
    <View style={styles.container}>
      {/* SVG Arc */}
      <View style={styles.svgWrapper}>
        <Svg width={200} height={115} viewBox="0 0 200 115">
          <Defs>
            <LinearGradient id="trustGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor="#EF4444" />
              <Stop offset="50%" stopColor="#FFBA00" />
              <Stop offset="100%" stopColor="#6D9773" />
            </LinearGradient>
          </Defs>

          {/* Track */}
          <Path
            d={TRACK_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
          />

          {/* Fill (animated) */}
          <AnimatedPath
            d={TRACK_PATH}
            fill="none"
            stroke="url(#trustGradient)"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeDasharray={[CIRCUMFERENCE, CIRCUMFERENCE]}
            animatedProps={animatedProps}
          />
        </Svg>

        {/* Score overlaid in center */}
        <View style={styles.scoreOverlay}>
          <Text style={[styles.scoreNumber, { color }]}>{score}</Text>
          <Text style={styles.scoreOut}>/100</Text>
        </View>
      </View>

      {/* Label */}
      <Text style={[styles.label, { color }]}>{label}</Text>

      {/* Star ratings */}
      <View style={styles.starsRow}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            color={i < starCount ? COLORS.primary : 'rgba(255,255,255,0.15)'}
            fill={i < starCount ? COLORS.primary : 'none'}
          />
        ))}
        <Text style={styles.ratingText}>{avgRating}</Text>
      </View>

      <Pressable onPress={() => {}}>
        <Text style={styles.reviewsLink}>See all {reviewCount} reviews →</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 16,
  },
  svgWrapper: {
    position: 'relative',
    width: 200,
    height: 115,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  scoreOverlay: {
    position: 'absolute',
    bottom: 4,
    left: 0,
    right: 0,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 2,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: '800',
    fontFamily: 'GoogleSans',
  },
  scoreOut: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    marginTop: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    fontFamily: 'GoogleSans',
    marginTop: 4,
    marginBottom: 10,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
    marginLeft: 4,
  },
  reviewsLink: {
    fontSize: 13,
    color: COLORS.primary,
    fontFamily: 'GoogleSans',
    fontWeight: '600',
  },
});
