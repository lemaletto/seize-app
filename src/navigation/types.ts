import {ParamListBase, RouteProp} from '@react-navigation/native';
import {StackNavigationProp} from '@react-navigation/stack';

export type RootStackParamList = {
  Launch: undefined;

  GetStarted: undefined;
  Editor: undefined;
  Home: undefined;
  Write: undefined;
  TypeWriter: {
    soundtrackId?: string;
  };

  //* Login Section
  Register: undefined;
  Login: undefined;

  Lyrics: {
    data?: {
      lyricsId?: string;
    };
  };
  Rendering: undefined;
  Share: undefined;
  Profile: {
    data?: any;
  };
  Cta: undefined;
  Record: undefined;
  Feed: undefined;
  Loading: {
    imageUrl?: string;
  };
  Settings: undefined;
  User: undefined;
  TypeWriterFeaturePresentation: undefined;
  ManagePassword: undefined;
};

export type RootNavigationProp = StackNavigationProp<
  RootStackParamList,
  keyof RootStackParamList
>;

export type RootParamProp = RouteProp<RootStackParamList>;
