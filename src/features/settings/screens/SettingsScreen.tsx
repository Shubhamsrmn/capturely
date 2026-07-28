import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Stack } from '@/components';

export function SettingsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header Bar */}
      <View style={styles.header}>
        <Text style={styles.logoTitle}>Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Stack space="lg">
          {/* About Section */}
          <View style={styles.card}>
            <Text style={styles.label}>About</Text>
            <Text style={styles.description}>
              Capturely is a high-performance utility designed to help you instantly extract, edit,
              save, and search text from your screenshots and camera images. Everything is processed
              locally on your device.
            </Text>
          </View>

          {/* Privacy Section */}
          <View style={styles.card}>
            <Text style={styles.label}>Privacy</Text>
            <Text style={styles.description}>
              Your privacy is paramount. Capturely does not use cloud sync, remote processing, or
              external servers for analytics. All images, text, and metadata are processed and saved
              directly on-device in secure local storage.
            </Text>
          </View>

          {/* Feedback Section */}
          <View style={styles.card}>
            <Text style={styles.label}>Feedback</Text>
            <Text style={styles.description}>
              We are constantly refining Capturely. For feature requests, bug reports, or general inquiries,
              feel free to contact us at support@capturely.app.
            </Text>
          </View>

          {/* Version Section */}
          <View style={styles.card}>
            <Text style={styles.label}>Version</Text>
            <Text style={styles.versionValue}>1.0.0</Text>
          </View>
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#111827',
    alignItems: 'center',
  },
  logoTitle: {
    color: '#F3F4F6',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#1F2937',
    borderRadius: 16,
    padding: 16,
  },
  label: {
    color: '#9CA3AF',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  description: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 20,
  },
  versionValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});
