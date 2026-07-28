import { router,useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Stack } from '@/components';
import { useCaptureStore } from '@/stores';

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { captures, deleteCapture } = useCaptureStore();
  
  const capture = captures.find((c) => c.id === id);
  const [isDeleteConfirmVisible, setIsDeleteConfirmVisible] = useState(false);

  if (!capture) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Pressable style={styles.headerIconButton} onPress={() => router.back()}>
            <Text style={styles.menuIconText}>←</Text>
          </Pressable>
          <Text style={styles.logoTitle}>Not Found</Text>
          <View style={styles.headerSpacer} />
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Capture not found.</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace('/(app)/(tabs)')}
          >
            <Text style={styles.backButtonText}>Go Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  function handleDelete() {
    setIsDeleteConfirmVisible(false);
    if (id) {
      deleteCapture(id);
      router.replace('/(app)/(tabs)');
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <Pressable
          style={styles.headerIconButton}
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Text style={styles.menuIconText}>←</Text>
        </Pressable>

        <Text style={styles.logoTitle}>View Capture</Text>

        <Pressable
          style={styles.deleteIconButton}
          onPress={() => setIsDeleteConfirmVisible(true)}
          accessibilityRole="button"
          accessibilityLabel="Delete Capture"
        >
          <Text style={styles.deleteIconText}>🗑️</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Captured Image */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: capture.imageUri }} style={styles.previewImage} resizeMode="contain" />
        </View>

        {/* Date Container */}
        <View style={styles.metaContainer}>
          <Text style={styles.metaLabel}>Captured On</Text>
          <Text style={styles.metaValue}>
            {new Date(capture.createdAt).toLocaleDateString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
        </View>

        {/* Extracted Text */}
        <View style={styles.textContainer}>
          <Text style={styles.textLabel}>Extracted Text</Text>
          <ScrollView style={styles.textScrollView} nestedScrollEnabled>
            <Text style={styles.extractedText}>{capture.content}</Text>
          </ScrollView>
        </View>

        {/* Delete Trigger Button (Primary Red) */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.deleteButton}
          onPress={() => setIsDeleteConfirmVisible(true)}
        >
          <Text style={styles.deleteButtonText}>Delete Capture</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Delete Confirmation Modal */}
      <Modal
        visible={isDeleteConfirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsDeleteConfirmVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Delete Capture</Text>
            <Text style={styles.modalDescription}>
              Are you sure you want to permanently delete this capture? This action cannot be undone.
            </Text>

            <Stack space="sm" style={styles.modalActions}>
              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleDelete}
              >
                <Text style={styles.confirmButtonText}>Delete</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.85}
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setIsDeleteConfirmVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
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
  headerIconButton: {
    padding: 8,
  },
  deleteIconButton: {
    padding: 8,
  },
  menuIconText: {
    color: '#F3F4F6',
    fontSize: 20,
    fontWeight: 'bold',
  },
  deleteIconText: {
    fontSize: 18,
  },
  logoTitle: {
    color: '#F3F4F6',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  imageContainer: {
    height: 240,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F2937',
    backgroundColor: '#111827',
    marginBottom: 20,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  metaContainer: {
    backgroundColor: '#111827',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 16,
    marginBottom: 16,
  },
  metaLabel: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  metaValue: {
    color: '#F3F4F6',
    fontSize: 14,
    fontWeight: '500',
  },
  textContainer: {
    backgroundColor: '#111827',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 16,
    marginBottom: 24,
  },
  textLabel: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  textScrollView: {
    maxHeight: 200,
  },
  extractedText: {
    color: '#FFFFFF',
    fontSize: 15,
    lineHeight: 22,
  },
  deleteButton: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#EF4444',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  backButton: {
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#030712',
    fontSize: 15,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(3, 7, 18, 0.75)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: '#111827',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 320,
    borderWidth: 1,
    borderColor: '#1F2937',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalDescription: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  modalActions: {
    width: '100%',
  },
  modalButton: {
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  confirmButton: {
    backgroundColor: '#EF4444',
  },
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  cancelButton: {
    backgroundColor: '#1F2937',
    borderWidth: 1,
    borderColor: '#374151',
  },
  cancelButtonText: {
    color: '#9CA3AF',
    fontSize: 15,
    fontWeight: '600',
  },
});
