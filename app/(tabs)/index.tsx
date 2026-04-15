import { useState } from 'react';
import { RefreshControl, StyleSheet, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TopBar } from '@/components/TopBar';
import { MomentsBar } from '@/components/home/MomentsBar';
import { PostCard } from '@/components/home/PostCard';
import { GigCard } from '@/components/home/GigCard';
import { VideoPostCard } from '@/components/home/VideoPostCard';
import { COLORS } from '@/constants/colors';
import { GIGS, POSTS } from '@/constants/dummy-data';

type FeedItem =
  | { type: 'moments'; id: string }
  | { type: 'post'; id: string; postId: string }
  | { type: 'gig'; id: string; gigId: string }
  | { type: 'video'; id: string; postId: string };

function buildFeed(): FeedItem[] {
  const items: FeedItem[] = [{ type: 'moments', id: 'moments' }];
  const textPosts = POSTS.filter((p) => !p.hasVideo);
  const videoPosts = POSTS.filter((p) => p.hasVideo);
  let gigIndex = 0;
  let videoIndex = 0;

  for (let i = 0; i < textPosts.length; i++) {
    items.push({ type: 'post', id: `post-${textPosts[i].id}`, postId: textPosts[i].id });

    // Inject gig every 3 posts
    if ((i + 1) % 3 === 0 && gigIndex < GIGS.length) {
      items.push({ type: 'gig', id: `gig-${GIGS[gigIndex].id}`, gigId: GIGS[gigIndex].id });
      gigIndex++;
    }

    // Inject video every 5 posts
    if ((i + 1) % 5 === 0 && videoIndex < videoPosts.length) {
      items.push({
        type: 'video',
        id: `video-${videoPosts[videoIndex].id}`,
        postId: videoPosts[videoIndex].id,
      });
      videoIndex++;
    }
  }
  return items;
}

const FEED = buildFeed();

export default function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false);

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TopBar />
      <FlashList
        data={FEED}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          if (item.type === 'moments') {
            return <MomentsBar />;
          }
          if (item.type === 'post') {
            const post = POSTS.find((p) => p.id === item.postId);
            return post ? <PostCard post={post} /> : null;
          }
          if (item.type === 'gig') {
            const gig = GIGS.find((g) => g.id === item.gigId);
            return gig ? <GigCard gig={gig} /> : null;
          }
          if (item.type === 'video') {
            const post = POSTS.find((p) => p.id === item.postId);
            return post ? <VideoPostCard post={post} /> : null;
          }
          return null;
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={COLORS.primary}
            colors={[COLORS.primary]}
          />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingBottom: 20,
  },
});
