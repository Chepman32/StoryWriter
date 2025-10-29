/**
 * StoryWriter App - Main Entry Point
 */

import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {DatabaseProvider} from '@nozbe/watermelondb/react';
import {RootNavigator} from './src/navigation';
import {database} from './src/database';
import {ErrorBoundary} from './src/components';
import {StyleSheet} from 'react-native';

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={styles.container}>
        <DatabaseProvider database={database}>
          <RootNavigator />
        </DatabaseProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
