import {createStackNavigator, TransitionPresets} from '@react-navigation/stack';
import {useAuthContext} from '../context';
import {IS_IOS} from '../config/constants';
import {LaunchScreen, GetStartedScreen} from '@features/launch/screens';
import {HomeScreen} from '@features/home/screens';
import {LoginScreen, RegisterScreen} from '@features/auth/screens';
import {LyricsScreen} from '@features/lyrics/screens';
import {ManagePassword, SettingsScreen} from '@features/settings/screens';
import {UserScreen} from '@features/user/screens';
import {ProfileScreen} from '@features/profile/screens';
import {
  LoadingScreen,
  RenderingScreen,
  ShareScreen,
} from '@features/share/screens';
import {navigationOptions} from './options';
import {TypeWriterScreen} from '@features/write/screens';

export const Routes = () => {
  const Stack = createStackNavigator();
  const {isLoggedIn, isFirstTimeConnected} = useAuthContext();
  const modalOptions = {
    ...(IS_IOS ? {...TransitionPresets.ModalSlideFromBottomIOS} : {}),
  };

  return (
    <Stack.Navigator initialRouteName="Launch">
      {!isLoggedIn ? (
        <Stack.Group
          screenOptions={{gestureEnabled: false, headerShown: false}}>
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
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Lyrics"
            component={LyricsScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Share"
            options={modalOptions}
            component={ShareScreen}
          />
          <Stack.Screen
            name="Rendering"
            component={RenderingScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={modalOptions}
          />
          <Stack.Screen
            name="Loading"
            component={LoadingScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="User"
            component={UserScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="Profile"
            component={ProfileScreen}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="ManagePassword"
            component={ManagePassword}
            options={{headerShown: false}}
          />
          <Stack.Screen
            name="TypeWriter"
            component={TypeWriterScreen}
            options={navigationOptions({
              options: {
                displayBackButton: true,
              },
            })}
          />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};
