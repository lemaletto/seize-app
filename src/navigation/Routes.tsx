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
  TypeWriterFeaturePresentation,
  ManagePassword,
} from '../screens';
import HomeScreen from '../screens/HomeScreen';
import {useAuthContext} from '../context';
import {IS_IOS} from '../config/constants';
import {LaunchScreen} from '@features/launch/screens/LaunchScreen';

export const Routes = () => {
  const Stack = createStackNavigator();
  const {isLoggedIn, isFirstTimeConnected} = useAuthContext();
  const modalOptions = {
    ...(IS_IOS ? {...TransitionPresets.ModalSlideFromBottomIOS} : {}),
  };

  const hiddenHeader = {
    headerShown: false,
  };

  const gestureDisabled = {
    gestureEnabled: false,
  };

  return (
    <Stack.Navigator screenOptions={hiddenHeader} initialRouteName="Launch">
      {!isLoggedIn ? (
        <Stack.Group screenOptions={gestureDisabled}>
          <Stack.Screen name="Launch" component={LaunchScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Group>
      ) : isFirstTimeConnected ? (
        <Stack.Group>
          <Stack.Screen name="GetStarted" component={GetStartedScreen} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Lyrics" component={LyricsScreen} />
          <Stack.Screen
            name="Share"
            options={modalOptions}
            component={ShareScreen}
          />
          <Stack.Screen name="Rendering" component={RenderingScreen} />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={modalOptions}
          />
          <Stack.Screen name="Loading" component={LoadingScreen} />
          <Stack.Screen name="User" component={UserScreen} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen
            name="TypeWriterFeaturePresentation"
            component={TypeWriterFeaturePresentation}
          />
          <Stack.Screen name="ManagePassword" component={ManagePassword} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};
