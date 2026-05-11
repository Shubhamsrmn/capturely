import { useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo } from 'react-native';

export function useAccessibilityPreferences() {
  const [isReduceMotionEnabled, setIsReduceMotionEnabled] = useState(false);

  useEffect(() => {
    void AccessibilityInfo.isReduceMotionEnabled().then(setIsReduceMotionEnabled);

    const subscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setIsReduceMotionEnabled,
    );

    return () => subscription.remove();
  }, []);

  return useMemo(
    () => ({
      isReduceMotionEnabled,
    }),
    [isReduceMotionEnabled],
  );
}
