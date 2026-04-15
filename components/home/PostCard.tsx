import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Avatar } from 'heroui-native/avatar';
import { Card } from 'heroui-native/card';
import { Heart, MessageCircle, Share2 } from 'lucide-react-native';
import { COLORS } from '@/constants/colors';
import { Post, USERS } from '@/constants/dummy-data';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const author = USERS.find((u) => u.id === post.userId) ?? USERS[0];

  function handleLike() {
    setLiked((v) => !v);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  }

  return (
    <Card className="mx-4 mb-3 rounded-3xl" style={styles.card}>
      <Card.Body>
        {/* Author row */}
        <View style={styles.authorRow}>
          <Avatar size="sm" alt={author.name} style={{ width: 36, height: 36, borderRadius: 18 }}>
            <Avatar.Fallback
              className="text-xs font-semibold"
              style={{ backgroundColor: author.avatarColor }}
            >
              {author.initials}
            </Avatar.Fallback>
          </Avatar>
          <View style={styles.authorInfo}>
            <Text style={styles.authorName}>{author.name}</Text>
            <Text style={styles.meta}>
              @{author.username} · {post.timeAgo}
            </Text>
          </View>
        </View>

        {/* Post text */}
        <Text style={styles.text}>{post.text}</Text>

        {/* Image placeholder */}
        {post.hasImage && (
          <View
            style={[styles.imagePlaceholder, { backgroundColor: post.imageColor ?? COLORS.card }]}
          />
        )}

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable style={styles.action} onPress={handleLike}>
            <Heart
              size={18}
              color={liked ? COLORS.primary : COLORS.textSecondary}
              fill={liked ? COLORS.primary : 'none'}
            />
            <Text style={[styles.actionCount, liked && { color: COLORS.primary }]}>
              {likeCount}
            </Text>
          </Pressable>

          <Pressable style={styles.action}>
            <MessageCircle size={18} color={COLORS.textSecondary} />
            <Text style={styles.actionCount}>{post.comments}</Text>
          </Pressable>

          <Pressable style={styles.action}>
            <Share2 size={18} color={COLORS.textSecondary} />
            <Text style={styles.actionCount}>{post.shares}</Text>
          </Pressable>
        </View>
      </Card.Body>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
  },
  meta: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  text: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontFamily: 'GoogleSans',
    lineHeight: 20,
    marginBottom: 12,
  },
  imagePlaceholder: {
    height: 180,
    borderRadius: 16,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 20,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  actionCount: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
});
