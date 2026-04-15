import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchField } from 'heroui-native/search-field';
import { Separator } from 'heroui-native/separator';
import { TopBar } from '@/components/TopBar';
import { ChatItem } from '@/components/chat/ChatItem';
import { COLORS } from '@/constants/colors';
import { CHATS, USERS } from '@/constants/dummy-data';

export default function ChatScreen() {
  const [query, setQuery] = useState('');

  const filteredChats = CHATS.filter((chat) => {
    if (!query.trim()) return true;
    const user = USERS.find((u) => u.id === chat.userId);
    const nameMatch = user?.name.toLowerCase().includes(query.toLowerCase());
    const msgMatch = chat.lastMessage.toLowerCase().includes(query.toLowerCase());
    return nameMatch || msgMatch;
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <TopBar title="Messages" />

      {/* Search */}
      <View style={styles.searchWrapper}>
        <SearchField value={query} onChange={setQuery}>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input placeholder="Search conversations..." />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
      </View>

      {/* Unread count banner */}
      {filteredChats.some((c) => c.unread > 0) && (
        <View style={styles.unreadBanner}>
          <Text style={styles.unreadBannerText}>
            {filteredChats.filter((c) => c.unread > 0).length} unread conversations
          </Text>
        </View>
      )}

      <FlashList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <>
            <ChatItem chat={item} />
            {index < filteredChats.length - 1 && (
              <Separator style={{ marginLeft: 76, marginRight: 0 }} />
            )}
          </>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No conversations found</Text>
          </View>
        }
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
