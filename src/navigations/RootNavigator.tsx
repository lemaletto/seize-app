import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import {
  LyricsScreen,
  ShareScreen,
  RenderingScreen,
  RegisterScreen,
  LoginScreen,
  GetStartedScreen,
  UserScreen,
  LoadingScreen,
  ProfileScreen,
  SettingsScreen,
  SplashScreen,
  TypeWriterFeaturePresentation,
  ManagePassword,
} from '../screens';
import HomeScreen from '../screens/HomeScreen';
import {useAuthContext} from '../context';
import {Platform} from 'react-native';

const RootNavigator = () => {
  const Stack = createStackNavigator();
  const {isLoggedIn, isFirstTimeConnected} = useAuthContext();
  const modalOptions = {
    ...(Platform.OS === 'ios'
      ? {...TransitionPresets.ModalSlideFromBottomIOS}
      : {}),
  };

  const hiddenHeader = {
    headerShown: false,
  };

  const gestureDisabled = {
    gestureEnabled: false,
  };

  return (
    <Stack.Navigator
      screenOptions={hiddenHeader}
      initialRouteName="SplashScreen">
      {!isLoggedIn ? (
        <Stack.Group screenOptions={gestureDisabled}>
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
          <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
        </Stack.Group>
      ) : isFirstTimeConnected ? (
        <Stack.Group>
          <Stack.Screen name="GetStartedScreen" component={GetStartedScreen} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen name="HomeScreen" component={HomeScreen} />
          <Stack.Screen name="LyricsScreen" component={LyricsScreen} />
          <Stack.Screen
            name="ShareScreen"
            options={modalOptions}
            component={ShareScreen}
          />
          <Stack.Screen name="RenderingScreen" component={RenderingScreen} />
          <Stack.Screen
            name="SettingsScreen"
            component={SettingsScreen}
            options={modalOptions}
          />
          <Stack.Screen name="LoadingScreen" component={LoadingScreen} />
          <Stack.Screen name="UserScreen" component={UserScreen} />
          <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
          <Stack.Screen
            name="TypeWriterFeaturePresentationScreen"
            component={TypeWriterFeaturePresentation}
          />
          <Stack.Screen name="ManagePassword" component={ManagePassword} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
