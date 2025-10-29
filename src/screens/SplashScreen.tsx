/**
 * Splash Screen - Physics-based animated intro with Skia
 */

import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {Canvas, Group, Path, vec, Skia, useValue, runTiming, Easing} from '@shopify/react-native-skia';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../theme';

const SplashScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();

  // Animation values
  const progress = useValue(0);
  const rotation = useValue(0);
  const scale = useValue(0);

  useEffect(() => {
    // Animate logo assembly
    runTiming(progress, 1, {
      duration: 1200,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    runTiming(rotation, 360, {
      duration: 1200,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    runTiming(scale, 1, {
      duration: 1200,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    // Navigate after animation
    const timer = setTimeout(() => {
      navigation.replace('Main' as never);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  // Create a simple logo path (pen/book icon)
  const logoPath = Skia.Path.Make();
  logoPath.moveTo(100, 150);
  logoPath.lineTo(150, 50);
  logoPath.lineTo(200, 150);
  logoPath.lineTo(150, 130);
  logoPath.close();

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Canvas style={styles.canvas}>
        <Group
          transform={[
            {translateX: 150},
            {translateY: 200},
            {scale: scale},
            {rotate: rotation},
          ]}>
          <Path
            path={logoPath}
            color={theme.colors.primary}
            style="stroke"
            strokeWidth={4}
            strokeCap="round"
            strokeJoin="round"
          />
        </Group>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  canvas: {
    width: 300,
    height: 400,
  },
});

export default SplashScreen;
