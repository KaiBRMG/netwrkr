import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import { Avatar } from 'heroui-native/avatar';
import { Heart, MessageCircle, Play } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { Post, USERS } from '@/constants/dummy-data';

interface VideoPostCardProps {
  post: Post;
}

export function VideoPostCard({ post }: VideoPostCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const author = USERS.find((u) => u.id === post.userId) ?? USERS[0];

  function handleLike() {
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  }

  return (
    <View style={styles.wrapper}>
      {/* Video frame (simulated) */}
      <View style={[styles.videoFrame, { backgroundColor: post.imageColor ?? COLORS.card }]}>
        {/* Overlay gradient bottom */}
        <View style={styles.overlay} />

        {/* Play button center */}
        <View style={styles.playBtn}>
          <Play size={28} color="#fff" fill="#fff" />
        </View>

        {/* VIDEO badge */}
        <View style={styles.videoBadge}>
          <Text style={styles.videoBadgeText}>VIDEO</Text>
        </View>

        {/* Bottom content */}
        <View style={styles.bottomContent}>
          {/* Author */}
          <View style={styles.authorRow}>
            <Avatar size="sm" alt={author.name} style={{ width: 32, height: 32, borderRadius: 16 }}>
              <Avatar.Fallback
                className="text-xs font-semibold"
                style={{ backgroundColor: author.avatarColor }}
              >
                {author.initials}
              </Avatar.Fallback>
            </Avatar>
            <Text style={styles.authorName}>{author.name}</Text>
          </View>

          {/* Caption */}
          <Text style={styles.caption} numberOfLines={2}>
            {post.text}
          </Text>

          {/* Actions */}
          <View style={styles.actions}>
            <Pressable style={styles.action} onPress={handleLike}>
              <Heart
                size={18}
                color={liked ? COLORS.primary : '#fff'}
                fill={liked ? COLORS.primary : 'none'}
              />
              <Text style={styles.actionText}>
                {likeCount > 999 ? `${(likeCount / 1000).toFixed(1)}k` : likeCount}
              </Text>
            </Pressable>
            <Pressable style={styles.action}>
              <MessageCircle size={18} color="#fff" />
              <Text style={styles.actionText}>{post.comments}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 24,
    overflow: 'hidden',
  },
  videoFrame: {
    height: 300,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: 'rgba(0,0,0,0)',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    // Simulate gradient with multiple layers
    backgroundImage: undefined,
  },
  playBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  videoBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: COLORS.amber,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  videoBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#fff',
    fontFamily: 'GoogleSans',
    letterSpacing: 0.8,
  },
  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
    backgroundColor: 'rgba(0,0,0,0.55)',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  authorName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
    fontFamily: 'GoogleSans',
  },
  caption: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    fontFamily: 'GoogleSans',
    lineHeight: 18,
    marginBottom: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionText: {
    fontSize: 13,
    color: '#fff',
    fontFamily: 'GoogleSans',
  },
});
