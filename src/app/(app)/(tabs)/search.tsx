import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCaptureStore } from '@/stores';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const { captures } = useCaptureStore();

  const filteredCaptures = captures.filter((item) =>
    item.content.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Search Input */}
      <View style={styles.searchBarContainer}>
        <TextInput
          placeholder="Search saved captures..."
          placeholderTextColor="#6B7280"
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
          autoFocus
        />
      </View>

      {/* Main Results / State */}
      {captures.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.messageText}>No saved captures.</Text>
        </View>
      ) : filteredCaptures.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.messageText}>No matches found.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredCaptures}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.captureCard}
              onPress={() => router.push({
                pathname: '/(app)/detail',
                params: { id: item.id },
              })}
            >
              <View style={styles.cardMainRow}>
                <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
                <View style={styles.cardContent}>
                  <Text style={styles.cardPreview} numberOfLines={2}>
                    {item.content}
                  </Text>
                  <Text style={styles.dateText}>
                    {new Date(item.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </Text>
                </View>
                <Text style={styles.chevron}>›</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712',
  },
  searchBarContainer: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  searchInput: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
    paddingHorizontal: 20,
    color: '#F3F4F6',
    fontSize: 15,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  messageText: {
    color: '#6B7280',
    fontSize: 15,
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  captureCard: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1F2937',
    marginBottom: 12,
  },
  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#1F2937',
  },
  cardContent: {
    flex: 1,
    paddingHorizontal: 12,
  },
  cardPreview: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  dateText: {
    color: '#6B7280',
    fontSize: 12,
  },
  chevron: {
    color: '#4B5563',
    fontSize: 22,
    fontWeight: '300',
  },
});
