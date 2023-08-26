import {ParamListBase, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

export type RootStackParamList = {
  SplashScreen: undefined;

  GetStartedScreen: undefined;
  EditorScreen: undefined;
  HomeScreen: undefined;
  WriteScreen: undefined;

  //* Login Section
  RegisterScreen: undefined;
  LoginScreen: undefined;

  LyricsScreen: {
    data?: any;
  };
  RenderingScreen: undefined;
  ShareScreen: undefined;
  ProfileScreen: {
    data?: any;
  };
  CtaScreen: undefined;
  RecordScreen: undefined;
  FeedScreen: undefined;
  LoadingScreen: undefined;
  SettingsScreen: undefined;
  UserScreen: undefined;
};

export type RootNavigationProp = StackNavigationProp<
  RootStackParamList,
  keyof RootStackParamList
>;

export type RootParamProp = RouteProp<ParamListBase> & {params: {data: any}};

export interface SectionsType {
  title: string;
  contentDisplayed: string;
  isActive: boolean;
}
