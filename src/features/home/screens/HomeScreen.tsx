import TextRecognition from '@react-native-ml-kit/text-recognition';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Stack } from '@/components';
import { useAuth } from '@/features/auth';
import { useCaptureStore } from '@/stores';

export function HomeScreen() {
  const { user } = useAuth();
  const { captures, hydrateCaptures } = useCaptureStore();
  
  const [isBottomSheetVisible, setIsBottomSheetVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSource, setLastSource] = useState<'camera' | 'gallery' | null>(null);
  
  // OCR Error modal state
  const [isErrorVisible, setIsErrorVisible] = useState(false);

  useEffect(() => {
    hydrateCaptures();
  }, [hydrateCaptures]);

  async function handleLaunchPicker(source: 'camera' | 'gallery') {
    setIsBottomSheetVisible(false);
    setLastSource(source);

    try {
      let result: ImagePicker.ImagePickerResult;

      if (source === 'camera') {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== 'granted') {
          alert('Camera permissions are required to scan screenshots.');
          return;
        }
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          quality: 1,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          quality: 1,
        });
      }

      if (result.canceled || !result.assets?.[0]?.uri) {
        return;
      }

      const selectedUri = result.assets[0].uri;
      await processOCR(selectedUri);
    } catch (error) {
      console.error('Image picker error:', error);
      alert('An error occurred while picking the image.');
    }
  }

  async function processOCR(imageUri: string) {
    setIsLoading(true);
    setIsErrorVisible(false);

    try {
      // Resolve path for local library processing
      const cleanUri = Platform.OS === 'ios' && imageUri.startsWith('file://') 
        ? imageUri.replace('file://', '') 
        : imageUri;

      const ocrResult = await TextRecognition.recognize(cleanUri);
      setIsLoading(false);

      if (ocrResult.text && ocrResult.text.trim().length > 0) {
        router.push({
          pathname: '/(app)/review',
          params: { imageUri, text: ocrResult.text },
        });
      } else {
        setIsErrorVisible(true);
      }
    } catch (error) {
      console.error('OCR Processing error:', error);
      setIsLoading(false);
      setIsErrorVisible(true);
    }
  }

  function handleTryAgain() {
    setIsErrorVisible(false);
    if (lastSource) {
      handleLaunchPicker(lastSource);
    }
  }

  function handleChooseAnother() {
    setIsErrorVisible(false);
    handleLaunchPicker('gallery');
  }

  // Display name or default avatar
  const profilePhoto = user?.kind === 'authenticated' ? user.avatarUrl : null;

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header Bar */}
      <View style={styles.header}>
        <Text style={styles.logoTitle}>Capturely</Text>

        <Pressable
          style={styles.avatarButton}
          onPress={() => router.push('/(app)/(tabs)/profile')}
          accessibilityRole="button"
          accessibilityLabel="Profile"
        >
          {profilePhoto ? (
            <Image source={{ uri: profilePhoto }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>👤</Text>
            </View>
          )}
        </Pressable>
      </View>

      {/* Main List or Empty State */}
      {captures.length > 0 ? (
        <FlatList
          data={captures}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.scrollList}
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
      ) : (
        /* Empty State View */
        <View style={styles.emptyStateContainer}>
          <Text style={styles.emptyStateTitle}>No captures yet</Text>
          <Text style={styles.emptyStateDescription}>
            Capture your first screenshot to get started.
          </Text>
          <TouchableOpacity
            style={styles.emptyStateCtaButton}
            onPress={() => setIsBottomSheetVisible(true)}
          >
            <Text style={styles.emptyStateCtaText}>Capture</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.fab}
        onPress={() => setIsBottomSheetVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Create Capture"
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      {/* Bottom Sheet Modal */}
      <Modal
        visible={isBottomSheetVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsBottomSheetVisible(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setIsBottomSheetVisible(false)}
        >
          <Pressable
            style={styles.bottomSheetContainer}
            onPress={(e) => e.stopPropagation()}
          >
            <View style={styles.bottomSheetHandle} />
            <Text style={styles.bottomSheetTitle}>Capture Information</Text>

            <Stack space="md" style={styles.bottomSheetActions}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.actionItem}
                onPress={() => handleLaunchPicker('camera')}
              >
                <View style={styles.actionIconContainer}>
                  <Text style={styles.actionIcon}>📷</Text>
                </View>
                <View style={styles.actionTextContainer}>
                  <Text style={styles.actionTitle}>Capture Photo</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={styles.actionItem}
                onPress={() => handleLaunchPicker('gallery')}
              >
                <View style={styles.actionIconContainer}>
                  <Text style={styles.actionIcon}>🖼️</Text>
                </View>
                <View style={styles.actionTextContainer}>
                  <Text style={styles.actionTitle}>Choose From Gallery</Text>
                </View>
              </TouchableOpacity>
            </Stack>
          </Pressable>
        </Pressable>
      </Modal>

      {/* OCR Loading Overlay */}
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#8B5CF6" />
            <Text style={styles.loadingText}>Extracting text...</Text>
          </View>
        </View>
      )}

      {/* No Text Found Error Modal */}
      <Modal
        visible={isErrorVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsErrorVisible(false)}
      >
        <View style={styles.errorBackdrop}>
          <View style={styles.errorContainer}>
            <Text style={styles.errorTitle}>No text detected.</Text>
            <Text style={styles.errorDescription}>
              {"We couldn't detect readable text in this image."}
            </Text>

            <Stack space="sm" style={styles.errorActions}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.errorButton, styles.primaryErrorButton]}
                onPress={handleChooseAnother}
              >
                <Text style={styles.primaryErrorButtonText}>Choose Another Image</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.errorButton, styles.secondaryErrorButton]}
                onPress={handleTryAgain}
              >
                <Text style={styles.secondaryErrorButtonText}>Try Again</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.errorButton, styles.cancelErrorButton]}
                onPress={() => setIsErrorVisible(false)}
              >
                <Text style={styles.cancelErrorButtonText}>Cancel</Text>
              </TouchableOpacity>
            </Stack>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#111827',
  },
  logoTitle: {
    color: '#F3F4F6',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  avatarButton: {
    padding: 4,
  },
  avatarImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  avatarPlaceholder: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1F2937',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    color: '#F3F4F6',
  },
  scrollList: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 90, // Spacing for FAB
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
  fab: {
    position: 'absolute',
    right: 24,
    bottom: Platform.OS === 'ios' ? 34 : 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#8B5CF6',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  fabText: {
    color: '#FFFFFF',
    fontSize: 28,
    lineHeight: 30,
    fontWeight: '300',
  },
  emptyStateContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyStateTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyStateDescription: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyStateCtaButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateCtaText: {
    color: '#030712',
    fontSize: 15,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(3, 7, 18, 0.6)',
    justifyContent: 'flex-end',
  },
  bottomSheetContainer: {
    backgroundColor: '#111827',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: Platform.OS === 'ios' ? 44 : 24,
    borderTopWidth: 1,
    borderTopColor: '#1F2937',
  },
  bottomSheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#374151',
    alignSelf: 'center',
    marginBottom: 16,
  },
  bottomSheetTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  bottomSheetActions: {
    width: '100%',
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F2937',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#374151',
  },
  actionIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#111827',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  actionIcon: {
    fontSize: 20,
  },
  actionTextContainer: {
    flex: 1,
  },
  actionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(3, 7, 18, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  loadingContainer: {
    backgroundColor: '#111827',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 12,
  },
  errorBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(3, 7, 18, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  errorContainer: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 340,
    borderWidth: 1,
    borderColor: '#1F2937',
    alignItems: 'center',
  },
  errorTitle: {
    color: '#EF4444',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorDescription: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  errorActions: {
    width: '100%',
  },
  errorButton: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  primaryErrorButton: {
    backgroundColor: '#FFFFFF',
  },
  primaryErrorButtonText: {
    color: '#030712',
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryErrorButton: {
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
  },
  secondaryErrorButtonText: {
    color: '#F3F4F6',
    fontSize: 15,
    fontWeight: '600',
  },
  cancelErrorButton: {
    backgroundColor: 'transparent',
  },
  cancelErrorButtonText: {
    color: '#9CA3AF',
    fontSize: 15,
    fontWeight: '500',
  },
});
