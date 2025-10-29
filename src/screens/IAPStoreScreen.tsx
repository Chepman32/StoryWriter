import React from 'react';
import {SafeAreaView, Text, StyleSheet} from 'react-native';
import {useTheme} from '../theme';

const IAPStoreScreen: React.FC = () => {
  const theme = useTheme();
  return (
    <SafeAreaView style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <Text style={[{color: theme.colors.text}]}>In-App Purchase Store</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({container: {flex: 1, padding: 20}});
export default IAPStoreScreen;
