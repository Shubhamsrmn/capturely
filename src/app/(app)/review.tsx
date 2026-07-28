import { router,useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Stack } from '@/components';
import { useCaptureStore } from '@/stores';

export default function ReviewScreen() {
  const { imageUri, text } = useLocalSearchParams<{ imageUri: string; text: string }>();
  const { addCapture } = useCaptureStore();
  const [editableText, setEditableText] = useState(text || '');

  function handleSave() {
    if (imageUri) {
      addCapture(imageUri, editableText);
      router.replace('/(app)/(tabs)');
    }
  }

  function handleCancel() {
    router.replace('/(app)/(tabs)');
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <Pressable
          style={styles.headerIconButton}
          onPress={handleCancel}
          accessibilityRole="button"
          accessibilityLabel="Back"
        >
          <Text style={styles.menuIconText}>←</Text>
        </Pressable>

        <Text style={styles.logoTitle}>Review Capture</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        {/* Selected Image Preview */}
        {imageUri && (
          <View style={styles.imageContainer}>
            <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="contain" />
          </View>
        )}

        {/* Editable Extracted Text */}
        <View style={styles.editorContainer}>
          <Text style={styles.editorLabel}>Extracted Text</Text>
          <TextInput
            multiline
            value={editableText}
            onChangeText={setEditableText}
            style={styles.textInput}
            placeholder="No text extracted."
            placeholderTextColor="#6B7280"
          />
        </View>

        {/* Action Buttons */}
        <Stack space="md" style={styles.actionsContainer}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleSave}
            style={[styles.button, styles.primaryButton]}
            accessibilityRole="button"
          >
            <Text style={styles.primaryButtonText}>Save</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleCancel}
            style={[styles.button, styles.secondaryButton]}
            accessibilityRole="button"
          >
            <Text style={styles.secondaryButtonText}>Cancel</Text>
          </TouchableOpacity>
        </Stack>
      </ScrollView>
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
  menuIconText: {
    color: '#F3F4F6',
    fontSize: 20,
    fontWeight: 'bold',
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
    height: 220,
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
  editorContainer: {
    backgroundColor: '#111827',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1F2937',
    padding: 16,
    marginBottom: 24,
  },
  editorLabel: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  textInput: {
    color: '#FFFFFF',
    fontSize: 15,
    minHeight: 120,
    textAlignVertical: 'top',
    padding: 0,
  },
  actionsContainer: {
    width: '100%',
  },
  button: {
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
  },
  primaryButtonText: {
    color: '#030712',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  secondaryButtonText: {
    color: '#F3F4F6',
    fontSize: 16,
    fontWeight: '600',
  },
});
