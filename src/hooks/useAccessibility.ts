/**
 * Accessibility Hook
 */

import {useEffect, useState} from 'react';
import {AccessibilityInfo} from 'react-native';

export const useAccessibility = () => {
  const [isScreenReaderEnabled, setIsScreenReaderEnabled] = useState(false);
  const [isReduceMotionEnabled, setIsReduceMotionEnabled] = useState(false);

  useEffect(() => {
    // Check if screen reader is enabled
    AccessibilityInfo.isScreenReaderEnabled().then(enabled => {
      setIsScreenReaderEnabled(enabled);
    });

    // Check if reduce motion is enabled
    AccessibilityInfo.isReduceMotionEnabled().then(enabled => {
      setIsReduceMotionEnabled(enabled);
    });

    // Listen for changes
    const screenReaderChangedSubscription = AccessibilityInfo.addEventListener(
      'screenReaderChanged',
      setIsScreenReaderEnabled,
    );

    const reduceMotionChangedSubscription = AccessibilityInfo.addEventListener(
      'reduceMotionChanged',
      setIsReduceMotionEnabled,
    );

    return () => {
      screenReaderChangedSubscription.remove();
      reduceMotionChangedSubscription.remove();
    };
  }, []);

  const announceForAccessibility = (message: string) => {
    AccessibilityInfo.announceForAccessibility(message);
  };

  return {
    isScreenReaderEnabled,
    isReduceMotionEnabled,
    announceForAccessibility,
  };
};
