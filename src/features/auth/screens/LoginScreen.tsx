import React from 'react';
import { Image, Linking, Platform, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Stack } from '@/components';

import { useAppleSignIn } from '../hooks/useAppleSignIn';
import { useAuth } from '../hooks/useAuth';
import { useGoogleSignIn } from '../hooks/useGoogleSignIn';

export function LoginScreen() {
  const { error, continueAsGuest } = useAuth();
  const google = useGoogleSignIn();
  const apple = useAppleSignIn();

  return (
    <SafeAreaView style={styles.container}>
      {/* 1. Header Bar */}
      <View style={styles.header}>
        {/* Menu Icon */}
        <Pressable style={styles.headerIconButton} accessibilityRole="button" accessibilityLabel="Menu">
          <Text style={styles.menuIconText}>☰</Text>
        </Pressable>

        {/* Capturely Logo Title */}
        <Text style={styles.logoTitle}>Capturely</Text>

        {/* Avatar Placeholder */}
        <Pressable style={styles.avatarButton} accessibilityRole="button" accessibilityLabel="Profile">
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>👤</Text>
          </View>
        </Pressable>
      </View>

      <Stack style={styles.content} space="xl">
        {/* 2. Visual Intelligence Waves Card */}
        <View style={styles.wavesCardContainer}>
          <Image
            source={require('../../../../assets/login-waves.jpg')}
            style={styles.wavesImage}
            resizeMode="cover"
          />
          {/* Overlay text at the bottom of the card */}
          <View style={styles.wavesOverlay}>
            <Text style={styles.wavesTitle}>Visual Intelligence.</Text>
            <Text style={styles.wavesSubtitle}>Precision tools for modern archives.</Text>
          </View>
        </View>

        {/* 3. Welcome Message */}
        <Stack align="center" space="xs" style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome back</Text>
          <Text style={styles.welcomeSubtitle}>
            Sign in to sync your library across devices.
          </Text>
        </Stack>

        {/* 4. Action Buttons */}
        <Stack space="md" style={styles.actionsContainer}>
          {/* Google Button */}
          {google.isAvailable && (
            <TouchableOpacity
              activeOpacity={0.85}
              disabled={google.signInDisabled}
              onPress={google.signIn}
              style={[styles.socialButton, styles.googleButton]}
              accessibilityRole="button"
              accessibilityLabel="Continue with Google"
            >
              <View style={styles.socialButtonContent}>
                {/* Custom Styled G Logo Icon */}
                <View style={styles.googleIconContainer}>
                  <Text style={styles.googleIconText}>G</Text>
                </View>
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </View>
            </TouchableOpacity>
          )}

          {/* Apple Button */}
          {(Platform.OS === 'ios' || apple.isAvailable) && (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={apple.signIn}
              style={[styles.socialButton, styles.appleButton]}
              accessibilityRole="button"
              accessibilityLabel="Continue with Apple"
            >
              <View style={styles.socialButtonContent}>
                <Text style={styles.appleIconSymbol}></Text>
                <Text style={styles.appleButtonText}>Continue with Apple</Text>
              </View>
            </TouchableOpacity>
          )}

          {/* Guest Login */}
          <Pressable onPress={continueAsGuest} style={styles.guestLinkButton}>
            <Text style={styles.guestLinkText}>
              Continue as Guest
            </Text>
          </Pressable>
        </Stack>

        {/* Error message display if authentication fails */}
        {error && (
          <Text style={styles.errorText}>
            ⚠️ {error}
          </Text>
        )}

        {/* 5. Security Caption */}
        <View style={styles.securityNotice}>
          <Text style={styles.securityText}>
            🔒 USES NATIVE OAUTH SHEETS FOR SECURE LOGIN
          </Text>
        </View>

        {/* 6. Footer Links */}
        <View style={styles.footer}>
          <Pressable onPress={() => void Linking.openURL('https://example.com/privacy')}>
            <Text style={styles.footerLink}>Privacy</Text>
          </Pressable>
          <Text style={styles.footerDivider}>•</Text>
          <Pressable onPress={() => void Linking.openURL('https://example.com/terms')}>
            <Text style={styles.footerLink}>Terms</Text>
          </Pressable>
          <Text style={styles.footerDivider}>•</Text>
          <Pressable onPress={() => void Linking.openURL('https://example.com/support')}>
            <Text style={styles.footerLink}>Support</Text>
          </Pressable>
        </View>
      </Stack>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712', // Dark slate background matching the mockup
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
  avatarButton: {
    padding: 4,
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
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  wavesCardContainer: {
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#1F2937',
    position: 'relative',
    backgroundColor: '#111827',
  },
  wavesImage: {
    width: '100%',
    height: '100%',
  },
  wavesOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(3, 7, 18, 0.75)', // translucent overlay for readability
  },
  wavesTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  wavesSubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
  },
  welcomeContainer: {
    marginTop: 16,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  welcomeSubtitle: {
    color: '#9CA3AF',
    fontSize: 14,
    textAlign: 'center',
  },
  actionsContainer: {
    marginTop: 24,
    width: '100%',
  },
  socialButton: {
    height: 52,
    borderRadius: 26, // Rounded pill shape matching the mockup
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  googleButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  googleButtonText: {
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
  },
  googleIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  googleIconText: {
    color: '#3B82F6', // A clean Google blue color for the G letter
    fontSize: 14,
    fontWeight: 'bold',
  },
  appleButton: {
    backgroundColor: '#000000', // Jet black background
    borderWidth: 1,
    borderColor: '#1F2937',
  },
  appleButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  appleIconSymbol: {
    color: '#FFFFFF',
    fontSize: 20,
    marginRight: 10,
    lineHeight: 22,
  },
  socialButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestLinkButton: {
    paddingVertical: 12,
    marginTop: 8,
    alignSelf: 'center',
  },
  guestLinkText: {
    color: '#9CA3AF',
    fontSize: 15,
    textDecorationLine: 'underline',
    textAlign: 'center',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 8,
    textAlign: 'center',
  },
  securityNotice: {
    marginTop: 16,
    alignItems: 'center',
  },
  securityText: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerLink: {
    color: '#6B7280',
    fontSize: 13,
    paddingHorizontal: 8,
  },
  footerDivider: {
    color: '#374151',
    fontSize: 12,
  },
});
