/**
 * Statistics Screen
 */

import React from 'react';
import {View, Text, StyleSheet, SafeAreaView, ScrollView} from 'react-native';
import {useTheme} from '../theme';

const StatisticsScreen: React.FC = () => {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <View style={[styles.header, {borderBottomColor: theme.colors.border}]}>
        <Text style={[styles.headerTitle, {color: theme.colors.text, ...theme.typography.largeTitle}]}>
          Statistics
        </Text>
      </View>
      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <Text style={[styles.comingSoon, {color: theme.colors.textSecondary, ...theme.typography.body}]}>
          Writing statistics and analytics coming soon!
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {flex: 1},
  header: {paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1},
  headerTitle: {fontWeight: '700'},
  content: {flex: 1},
  contentContainer: {padding: 20},
  comingSoon: {textAlign: 'center', marginTop: 60},
});

export default StatisticsScreen;
