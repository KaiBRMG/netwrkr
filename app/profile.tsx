import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Avatar } from 'heroui-native/avatar';
import { Card } from 'heroui-native/card';
import { Separator } from 'heroui-native/separator';
import { Tabs as HeroTabs } from 'heroui-native/tabs';
import { ArrowLeft, Briefcase, Calendar } from 'lucide-react-native';
import { router } from 'expo-router';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { TrustIndex } from '@/components/profile/TrustIndex';
import { PostCard } from '@/components/home/PostCard';
import { COLORS } from '@/constants/colors';
import {
  CURRENT_USER,
  EXPERIENCES,
  POSTS,
  REVIEWS,
  USERS,
} from '@/constants/dummy-data';

const userPosts = POSTS.filter((p) => p.userId === CURRENT_USER.id);
const videoPosts = userPosts.filter((p) => p.hasVideo);
const freePosts = userPosts.filter((p) => !p.hasVideo);

type PostFilter = 'all' | 'free' | 'paid';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('about');
  const [postFilter, setPostFilter] = useState<PostFilter>('all');

  const filteredPosts =
    postFilter === 'all' ? userPosts : postFilter === 'free' ? freePosts : videoPosts;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={22} color={COLORS.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile header */}
        <ProfileHeader user={CURRENT_USER} isCurrentUser />

        <Separator />

        {/* Tabs */}
        <HeroTabs value={activeTab} onValueChange={setActiveTab} variant="secondary">
          <HeroTabs.List className="mx-4 mt-4 mb-2">
            <HeroTabs.Indicator />
            <HeroTabs.Trigger value="about">
              <HeroTabs.Label>About</HeroTabs.Label>
            </HeroTabs.Trigger>
            <HeroTabs.Trigger value="posts">
              <HeroTabs.Label>Posts</HeroTabs.Label>
            </HeroTabs.Trigger>
          </HeroTabs.List>

          {/* About tab */}
          <HeroTabs.Content value="about">
            {/* Trust Index */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Trust Index</Text>
              <TrustIndex score={CURRENT_USER.trustScore} reviewCount={47} avgRating={4.6} />
            </View>

            <Separator className="mx-4" />

            {/* Completed gigs */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Completed Gigs</Text>
              <View style={styles.gigsCountRow}>
                <View style={styles.gigsCountBox}>
                  <Briefcase size={28} color={COLORS.primary} />
                  <Text style={styles.gigsNumber}>{CURRENT_USER.completedGigs}</Text>
                  <Text style={styles.gigsLabel}>jobs done</Text>
                </View>
              </View>
            </View>

            <Separator className="mx-4" />

            {/* Skills */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Skills</Text>
              <View style={styles.skillsWrap}>
                {CURRENT_USER.skills.map((skill) => (
                  <View key={skill} style={styles.skillChip}>
                    <Text style={styles.skillText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>

            <Separator className="mx-4" />

            {/* Experience */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Experience</Text>
              {EXPERIENCES.map((exp, index) => (
                <View key={exp.id}>
                  <View style={styles.expItem}>
                    <View style={styles.expDot} />
                    <View style={styles.expContent}>
                      <Text style={styles.expTitle}>{exp.title}</Text>
                      <Text style={styles.expCompany}>{exp.company}</Text>
                      <View style={styles.expDuration}>
                        <Calendar size={11} color={COLORS.textSecondary} />
                        <Text style={styles.expDurationText}>{exp.duration}</Text>
                      </View>
                    </View>
                  </View>
                  {index < EXPERIENCES.length - 1 && (
                    <View style={styles.expLine} />
                  )}
                </View>
              ))}
            </View>

            <Separator className="mx-4" />

            {/* Reviews */}
            <View style={[styles.section, { paddingBottom: 24 }]}>
              <Text style={styles.sectionTitle}>Reviews</Text>
              {REVIEWS.map((review) => {
                const reviewer = USERS.find((u) => u.id === review.userId);
                return (
                  <Card key={review.id} className="mb-3 rounded-2xl" style={styles.reviewCard}>
                    <Card.Body>
                      <View style={styles.reviewHeader}>
                        <Avatar size="sm" alt={reviewer?.name ?? 'User'} style={{ width: 32, height: 32, borderRadius: 16 }}>
                          <Avatar.Fallback
                            className="text-xs"
                            style={{ backgroundColor: reviewer?.avatarColor }}
                          >
                            {reviewer?.initials}
                          </Avatar.Fallback>
                        </Avatar>
                        <View style={styles.reviewMeta}>
                          <Text style={styles.reviewerName}>{reviewer?.name}</Text>
                          <Text style={styles.reviewTime}>{review.timeAgo}</Text>
                        </View>
                        <View style={styles.reviewStars}>
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Text key={i} style={{ color: COLORS.primary, fontSize: 12 }}>
                              ★
                            </Text>
                          ))}
                        </View>
                      </View>
                      <Text style={styles.reviewText}>{review.text}</Text>
                    </Card.Body>
                  </Card>
                );
              })}
            </View>
          </HeroTabs.Content>

          {/* Posts tab */}
          <HeroTabs.Content value="posts">
            {/* Post filter */}
            <View style={styles.postFilters}>
              {(['all', 'free', 'paid'] as PostFilter[]).map((f) => (
                <Pressable
                  key={f}
                  style={[styles.filterChip, postFilter === f && styles.filterChipActive]}
                  onPress={() => setPostFilter(f)}
                >
                  <Text
                    style={[
                      styles.filterChipText,
                      postFilter === f && styles.filterChipTextActive,
                    ]}
                  >
                    {f === 'all' ? 'All Posts' : f === 'free' ? 'Free Videos' : 'Paid Videos'}
                  </Text>
                </Pressable>
              ))}
            </View>

            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <View style={styles.emptyPosts}>
                <Text style={styles.emptyPostsText}>No posts in this category</Text>
              </View>
            )}

            <View style={{ height: 24 }} />
          </HeroTabs.Content>
        </HeroTabs>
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
  headerRight: {
    width: 36,
  },
  section: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  gigsCountRow: {
    alignItems: 'center',
  },
  gigsCountBox: {
    alignItems: 'center',
    gap: 4,
  },
  gigsNumber: {
    fontSize: 48,
    fontWeight: '800',
    color: COLORS.primary,
    fontFamily: 'GoogleSans',
    lineHeight: 52,
  },
  gigsLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  skillsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(109,151,115,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(109,151,115,0.3)',
  },
  skillText: {
    fontSize: 13,
    color: COLORS.sage,
    fontFamily: 'GoogleSans',
    fontWeight: '500',
  },
  expItem: {
    flexDirection: 'row',
    gap: 12,
    paddingBottom: 4,
  },
  expDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.primary,
    marginTop: 5,
    zIndex: 1,
  },
  expLine: {
    width: 2,
    height: 16,
    backgroundColor: COLORS.cardBorder,
    marginLeft: 4,
  },
  expContent: {
    flex: 1,
    paddingBottom: 8,
  },
  expTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
  },
  expCompany: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    marginTop: 2,
  },
  expDuration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  expDurationText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  reviewCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  reviewMeta: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
  },
  reviewTime: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  reviewStars: {
    flexDirection: 'row',
    gap: 1,
  },
  reviewText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    lineHeight: 19,
  },
  postFilters: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 4,
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  filterChipTextActive: {
    color: COLORS.background,
    fontWeight: '700',
  },
  emptyPosts: {
    alignItems: 'center',
    padding: 40,
  },
  emptyPostsText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
});
