import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { Button } from 'heroui-native/button';
import { Label } from 'heroui-native/label';
import { Select } from 'heroui-native/select';
import { Separator } from 'heroui-native/separator';
import { TextArea } from 'heroui-native/text-area';
import { TextField } from 'heroui-native/text-field';
import { Input } from 'heroui-native/input';
import { Tabs as HeroTabs } from 'heroui-native/tabs';
import { Image as ImageIcon, MapPin, Video } from 'lucide-react-native';
import { TopBar } from '@/components/TopBar';
import { COLORS } from '@/constants/colors';
import { GIG_CATEGORIES } from '@/constants/dummy-data';
import { useCollapsibleHeader } from '@/hooks/use-collapsible-header';

type PostType = 'post' | 'gig' | 'request';

export default function PostScreen() {
  const [postType, setPostType] = useState<PostType>('post');
  const [content, setContent] = useState('');
  const [gigTitle, setGigTitle] = useState('');
  const [gigPay, setGigPay] = useState('');
  const { scrollHandler, headerAnimatedStyle, headerHeight } = useCollapsibleHeader();

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingTop: headerHeight + 8 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        {/* Post type selector */}
        <HeroTabs
          value={postType}
          onValueChange={(v) => setPostType(v as PostType)}
          variant="primary"
          className="mb-6"
        >
          <HeroTabs.List>
            <HeroTabs.Indicator />
            <HeroTabs.Trigger value="post">
              <HeroTabs.Label>Post</HeroTabs.Label>
            </HeroTabs.Trigger>
            <HeroTabs.Trigger value="gig">
              <HeroTabs.Label>Gig Post</HeroTabs.Label>
            </HeroTabs.Trigger>
            <HeroTabs.Trigger value="request">
              <HeroTabs.Label>Gig Request</HeroTabs.Label>
            </HeroTabs.Trigger>
          </HeroTabs.List>
        </HeroTabs>

        {/* Type indicator */}
        {postType !== 'post' && (
          <View style={styles.typeInfo}>
            <View
              style={[
                styles.typeDot,
                { backgroundColor: postType === 'gig' ? COLORS.primary : COLORS.amber },
              ]}
            />
            <Text style={styles.typeInfoText}>
              {postType === 'gig'
                ? 'You\'re offering a gig — others can apply'
                : 'You\'re requesting help — workers can respond'}
            </Text>
          </View>
        )}

        {/* Gig-specific fields */}
        {postType !== 'post' && (
          <>
            <TextField className="mb-4">
              <Label>Gig Title</Label>
              <Input
                placeholder="e.g. Fix leaking kitchen faucet"
                value={gigTitle}
                onChangeText={setGigTitle}
              />
            </TextField>

            <View style={styles.row}>
              <View style={styles.halfField}>
                <TextField>
                  <Label>Pay / Budget</Label>
                  <Input placeholder="e.g. $80–$120" value={gigPay} onChangeText={setGigPay} />
                </TextField>
              </View>

              <View style={styles.halfField}>
                <Select>
                  <Label style={styles.selectLabel}>Category</Label>
                  <Select.Trigger>
                    <Select.Value placeholder="Choose..." />
                    <Select.TriggerIndicator />
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Overlay />
                    <Select.Content presentation="bottom-sheet">
                      <Select.Close />
                      <Select.ListLabel>Category</Select.ListLabel>
                      {GIG_CATEGORIES.map((cat) => (
                        <Select.Item key={cat} value={cat} label={cat}>
                          <Select.ItemIndicator />
                        </Select.Item>
                      ))}
                    </Select.Content>
                  </Select.Portal>
                </Select>
              </View>
            </View>

            <Separator className="my-4" />
          </>
        )}

        {/* Content / description */}
        <TextField className="mb-4">
          <Label>{postType === 'post' ? 'What\'s on your mind?' : 'Description'}</Label>
          <TextArea
            placeholder={
              postType === 'post'
                ? 'Share an update, skill tip, or story...'
                : 'Describe the job in detail — location, timing, requirements...'
            }
            value={content}
            onChangeText={setContent}
            style={styles.textArea}
          />
        </TextField>

        {/* Media actions */}
        <View style={styles.mediaRow}>
          <Text style={styles.mediaLabel}>Add media:</Text>
          <View style={styles.mediaButtons}>
            <Pressable style={styles.mediaBtn}>
              <ImageIcon size={18} color={COLORS.sage} />
              <Text style={styles.mediaBtnText}>Photo</Text>
            </Pressable>
            <Pressable style={styles.mediaBtn}>
              <Video size={18} color={COLORS.amber} />
              <Text style={styles.mediaBtnText}>Video</Text>
            </Pressable>
            <Pressable style={styles.mediaBtn}>
              <MapPin size={18} color={COLORS.primary} />
              <Text style={styles.mediaBtnText}>Location</Text>
            </Pressable>
          </View>
        </View>

        {/* Submit */}
        <Button
          style={styles.submitBtn}
          onPress={() => {}}
          isDisabled={!content.trim() && !gigTitle.trim()}
        >
          <Button.Label style={styles.submitBtnLabel}>
            {postType === 'post' ? 'Publish Post' : postType === 'gig' ? 'Post Gig' : 'Post Request'}
          </Button.Label>
        </Button>
      </Animated.ScrollView>
      <TopBar title="Create" animatedStyle={headerAnimatedStyle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  typeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  typeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  typeInfoText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 4,
  },
  halfField: {
    flex: 1,
  },
  selectLabel: {
    fontFamily: 'GoogleSans',
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  textArea: {
    minHeight: 120,
  },
  mediaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  mediaLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  mediaButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  mediaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  mediaBtnText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 52,
  },
  submitBtnLabel: {
    color: COLORS.background,
    fontFamily: 'GoogleSans',
    fontWeight: '700',
    fontSize: 15,
  },
});
