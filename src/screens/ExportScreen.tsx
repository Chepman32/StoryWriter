/**
 * Export Screen - Export functionality
 */

import React from 'react';
import {View, Text, StyleSheet, SafeAreaView, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {useTheme} from '../theme';

const ExportScreen: React.FC = () => {
  const theme = useTheme();
  const navigation = useNavigation();

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[{color: theme.colors.primary, fontSize: 28}]}>✕</Text>
        </TouchableOpacity>
        <Text style={[{color: theme.colors.text, ...theme.typography.headline}]}>Export</Text>
        <View style={{width: 44}} />
      </View>
      <View style={styles.content}>
        <Text style={[{color: theme.colors.text}]}>Export to PDF, Markdown, or JSON</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20},
  content: {flex: 1, padding: 20},
});
export default ExportScreen;
