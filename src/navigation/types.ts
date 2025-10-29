/**
 * Navigation Types
 */

import {NavigatorScreenParams} from '@react-navigation/native';

export type RootStackParamList = {
  Splash: undefined;
  Main: NavigatorScreenParams<MainTabParamList>;
  Editor: {projectId: string; sceneId?: string};
  Corkboard: {projectId: string};
  Export: {projectId: string};
  Settings: undefined;
  ProjectSettings: {projectId: string};
  CharacterDetail: {projectId: string; characterId?: string};
  LocationDetail: {projectId: string; locationId?: string};
  IAPStore: undefined;
};

export type MainTabParamList = {
  Library: undefined;
  Statistics: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
