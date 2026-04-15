import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { ListGroup } from 'heroui-native/list-group';
import { Tabs as HeroTabs } from 'heroui-native/tabs';
import { TopBar } from '@/components/TopBar';
import { GigMapView } from '@/components/explore/GigMapView';
import { GigListItem } from '@/components/explore/GigListItem';
import { VideoPostCard } from '@/components/home/VideoPostCard';
import { COLORS } from '@/constants/colors';
import { GIG_CATEGORIES, GIGS, POSTS } from '@/constants/dummy-data';
import { useCollapsibleHeader } from '@/hooks/use-collapsible-header';

const videoPosts = POSTS.filter((p) => p.hasVideo);

export default function ExploreScreen() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [gigFilter, setGigFilter] = useState<'available' | 'requests'>('available');
  const [activeTab, setActiveTab] = useState('map');
  const { scrollHandler, headerAnimatedStyle, headerHeight } = useCollapsibleHeader();

  const filteredGigs = GIGS.filter((g) => {
    const categoryMatch = !activeCategory || g.category === activeCategory;
    const filterMatch = gigFilter === 'available' ? !g.isRequest : g.isRequest;
    return categoryMatch && filterMatch;
  });

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[1]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: headerHeight }}
      >
        {/* Map */}
        <View style={styles.mapSection}>
          <GigMapView />
        </View>

        {/* Sticky filter bar */}
        <View style={styles.stickyFilters}>
          {/* Category chips */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsRow}
          >
            <Pressable
              style={[styles.chip, !activeCategory && styles.chipActive]}
              onPress={() => setActiveCategory(null)}
            >
              <Text style={[styles.chipText, !activeCategory && styles.chipTextActive]}>All</Text>
            </Pressable>
            {GIG_CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                style={[styles.chip, activeCategory === cat && styles.chipActive]}
                onPress={() => setActiveCategory(activeCategory === cat ? null : cat)}
              >
                <Text
                  style={[styles.chipText, activeCategory === cat && styles.chipTextActive]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {/* Available / Requests toggle */}
          <View style={styles.toggleRow}>
            <Pressable
              style={[styles.toggle, gigFilter === 'available' && styles.toggleActive]}
              onPress={() => setGigFilter('available')}
            >
              <Text
                style={[
                  styles.toggleText,
                  gigFilter === 'available' && styles.toggleTextActive,
                ]}
              >
                Available Gigs
              </Text>
            </Pressable>
            <Pressable
              style={[styles.toggle, gigFilter === 'requests' && styles.toggleActive]}
              onPress={() => setGigFilter('requests')}
            >
              <Text
                style={[
                  styles.toggleText,
                  gigFilter === 'requests' && styles.toggleTextActive,
                ]}
              >
                Gig Requests
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Content tabs */}
        <View style={styles.tabsContainer}>
          <HeroTabs value={activeTab} onValueChange={setActiveTab} variant="secondary">
            <HeroTabs.List className="mx-4 mb-3">
              <HeroTabs.Indicator />
              <HeroTabs.Trigger value="map">
                <HeroTabs.Label>Map</HeroTabs.Label>
              </HeroTabs.Trigger>
              <HeroTabs.Trigger value="list">
                <HeroTabs.Label>List</HeroTabs.Label>
              </HeroTabs.Trigger>
              <HeroTabs.Trigger value="videos">
                <HeroTabs.Label>Video Series</HeroTabs.Label>
              </HeroTabs.Trigger>
            </HeroTabs.List>

            <HeroTabs.Content value="map">
              <View style={styles.mapTabContent}>
                <GigMapView />
                <Text style={styles.mapHint}>
                  {filteredGigs.length} gigs near you
                </Text>
              </View>
            </HeroTabs.Content>

            <HeroTabs.Content value="list">
              <ListGroup className="mx-4 rounded-2xl">
                {filteredGigs.map((gig, index) => (
                  <GigListItem
                    key={gig.id}
                    gig={gig}
                    isLast={index === filteredGigs.length - 1}
                  />
                ))}
              </ListGroup>
              {filteredGigs.length === 0 && (
                <Text style={styles.emptyText}>No gigs match your filters</Text>
              )}
            </HeroTabs.Content>

            <HeroTabs.Content value="videos">
              {videoPosts.map((post) => (
                <VideoPostCard key={post.id} post={post} />
              ))}
            </HeroTabs.Content>
          </HeroTabs>
        </View>
      </Animated.ScrollView>
      <TopBar title="Explore" animatedStyle={headerAnimatedStyle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  mapSection: {
    paddingTop: 8,
    paddingBottom: 4,
  },
  stickyFilters: {
    backgroundColor: COLORS.background,
    paddingTop: 8,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.cardBorder,
  },
  chipsRow: {
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  chipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    fontWeight: '500',
  },
  chipTextActive: {
    color: COLORS.background,
    fontWeight: '700',
  },
  toggleRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 4,
    backgroundColor: COLORS.surface,
    borderRadius: 10,
    padding: 3,
  },
  toggle: {
    flex: 1,
    paddingVertical: 7,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleActive: {
    backgroundColor: COLORS.amber,
  },
  toggleText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    fontWeight: '500',
  },
  toggleTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  tabsContainer: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  mapTabContent: {
    paddingBottom: 12,
  },
  mapHint: {
    textAlign: 'center',
    marginTop: 8,
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  emptyText: {
    textAlign: 'center',
    padding: 32,
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
});
