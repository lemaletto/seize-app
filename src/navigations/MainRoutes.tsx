import React from 'react';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
// import {loadAsync} from 'expo-font';
// import * as SplashScreen from 'expo-splash-screen';
import {NavigationContainer} from '@react-navigation/native';
import RootNavigator from './RootNavigator';

// import {fonts} from '../styles/fonts';
// import {useToast} from '../context';

// SplashScreen.preventAutoHideAsync()
//   .then((result) => console.log(`auto hide succeeded: ${result}`))
//   .catch(console.warn);

const MainRoutes = () => {
  // const [appIsReady, setAppIsReady] = useState(false);
  // const {display} = useToast();

  // useEffect(() => {
  //   (async () => {
  //     try {
  //       await loadAsync(fonts);
  //       await new Promise((res) => setTimeout(res, 3000));
  //       setAppIsReady(true);
  //     } catch (error) {
  //       display(
  //         'error',
  //         'Une erreur est survenu',
  //         'Veuillez réessayer plus tard'
  //       );
  //     }
  //   })();
  // }, []);

  // const onLayoutRootView = useCallback(async () => {
  //   if (appIsReady) {
  //     await SplashScreen.hideAsync();
  //   }
  // }, [appIsReady]);

  // if (!appIsReady) {
  //   return null;
  // }

  return (
    <NavigationContainer>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{flex: 1}}>
        <View style={{flex: 1}}>
          <RootNavigator />
        </View>
      </KeyboardAvoidingView>
    </NavigationContainer>
  );
};

export default MainRoutes;
