import React, {useEffect} from 'react';
import TrackPlayer from 'react-native-track-player';
import {View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import RootNavigator from './RootNavigator';
import SplashScreen from 'react-native-splash-screen';
import {AuthContextProvider} from '../context';

const MainRoutes = () => {
  useEffect(() => {
    const ac = new AbortController();

    SplashScreen.hide();

    (async () => {
      // todo - check i have error setup player
      await TrackPlayer.setupPlayer();
    })();

    return function cleanup() {
      ac.abort();
    };
  }, []);

  return (
    <NavigationContainer>
      <AuthContextProvider>
        <View style={{flex: 1}}>
          <RootNavigator />
        </View>
      </AuthContextProvider>
    </NavigationContainer>
  );
};

export default MainRoutes;
