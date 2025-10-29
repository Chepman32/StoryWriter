import React from 'react';
import {SafeAreaView, Text, StyleSheet} from 'react-native';
import {useTheme} from '../theme';

const ProjectSettingsScreen: React.FC = () => {
  const theme = useTheme();
  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text style={[{color: theme.colors.text}]}>Project Settings</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({container: {flex: 1, padding: 20}});
export default ProjectSettingsScreen;
