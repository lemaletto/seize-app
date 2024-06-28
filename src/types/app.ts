import {ParamListBase, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

export type RootStackParamList = {
  SplashScreen: undefined;

  GetStartedScreen: undefined;
  EditorScreen: undefined;
  HomeScreen: undefined;
  WriteScreen: {
    soundtrackUrl?: string;
  };

  //* Login Section
  RegisterScreen: undefined;
  LoginScreen: undefined;

  LyricsScreen: {
    data?: {
      lyricsId?: string;
    };
  };
  RenderingScreen: undefined;
  ShareScreen: undefined;
  ProfileScreen: {
    data?: any;
  };
  CtaScreen: undefined;
  RecordScreen: undefined;
  FeedScreen: undefined;
  LoadingScreen: {
    imageUrl?: string;
  };
  SettingsScreen: undefined;
  UserScreen: undefined;
  TypeWriterFeaturePresentationScreen: undefined;
  ManagePassword: undefined;
};

export type RootNavigationProp = StackNavigationProp<
  RootStackParamList,
  keyof RootStackParamList
>;

export type RootParamProp = RouteProp<ParamListBase> & {params?: any};
