/**
 * StoryWriter App - Main Entry Point
 */

import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {DatabaseProvider} from '@nozbe/watermelondb/react';
import {RootNavigator} from './src/navigation';
import {database} from './src/database';
import {StyleSheet} from 'react-native';

const App: React.FC = () => {
  return (
    <GestureHandlerRootView style={styles.container}>
      <DatabaseProvider database={database}>
        <RootNavigator />
      </DatabaseProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
