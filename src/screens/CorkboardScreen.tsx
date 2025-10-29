/**
 * Corkboard Screen - Visual scene overview
 */

import React from 'react';
import {View, Text, StyleSheet, SafeAreaView} from 'react-native';
import {useTheme} from '../theme';

const CorkboardScreen: React.FC = () => {
  const theme = useTheme();
  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text style={[{color: theme.colors.text, ...theme.typography.title2}]}>Corkboard View</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({container: {flex: 1, padding: 20}});
export default CorkboardScreen;
