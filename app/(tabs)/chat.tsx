import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { FlashList } from '@shopify/flash-list';
import { SearchField } from 'heroui-native/search-field';
import { Separator } from 'heroui-native/separator';
import { TopBar } from '@/components/TopBar';
import { ChatItem } from '@/components/chat/ChatItem';
import { COLORS } from '@/constants/colors';
import { CHATS, Chat, USERS } from '@/constants/dummy-data';
import { useCollapsibleHeader } from '@/hooks/use-collapsible-header';

const AnimatedFlashList = Animated.createAnimatedComponent(FlashList) as unknown as typeof FlashList;

export default function ChatScreen() {
  const [query, setQuery] = useState('');
  const { scrollHandler, headerAnimatedStyle, headerHeight } = useCollapsibleHeader();

  const filteredChats = CHATS.filter((chat) => {
    if (!query.trim()) return true;
    const user = USERS.find((u) => u.id === chat.userId);
    const nameMatch = user?.name.toLowerCase().includes(query.toLowerCase());
    const msgMatch = chat.lastMessage.toLowerCase().includes(query.toLowerCase());
    return nameMatch || msgMatch;
  });

  const unreadCount = filteredChats.filter((c) => c.unread > 0).length;

  return (
    <View style={styles.container}>
      <AnimatedFlashList
        data={filteredChats}
        keyExtractor={(item: Chat) => item.id}
        renderItem={({ item, index }: { item: Chat; index: number }) => (
          <>
            <ChatItem chat={item} />
            {index < filteredChats.length - 1 && (
              <Separator style={{ marginLeft: 76, marginRight: 0 }} />
            )}
          </>
        )}
        ListHeaderComponent={
          <View>
            <View style={styles.searchWrapper}>
              <SearchField value={query} onChange={setQuery}>
                <SearchField.Group>
                  <SearchField.SearchIcon />
                  <SearchField.Input placeholder="Search conversations..." />
                  <SearchField.ClearButton />
                </SearchField.Group>
              </SearchField>
            </View>
            {unreadCount > 0 && (
              <View style={styles.unreadBanner}>
                <Text style={styles.unreadBannerText}>
                  {unreadCount} unread conversations
                </Text>
              </View>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No conversations found</Text>
          </View>
        }
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        contentContainerStyle={{ paddingTop: headerHeight }}
        showsVerticalScrollIndicator={false}
      />
      <TopBar title="Messages" animatedStyle={headerAnimatedStyle} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  unreadBanner: {
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: 'rgba(255,186,0,0.1)',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  unreadBannerText: {
    fontSize: 12,
    color: COLORS.primary,
    fontFamily: 'GoogleSans',
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontFamily: 'GoogleSans',
  },
});
