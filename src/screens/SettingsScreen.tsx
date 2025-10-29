import React from 'react';
import {View, Text, SafeAreaView, StyleSheet} from 'react-native';
import {useTheme} from '../theme';

const SettingsScreen: React.FC = () => {
  const theme = useTheme();
  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text style={[{color: theme.colors.text, ...theme.typography.title2}]}>Settings</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({container: {flex: 1, padding: 20}});
export default SettingsScreen;
