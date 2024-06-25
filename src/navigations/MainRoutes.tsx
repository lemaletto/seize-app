import React, {useEffect} from 'react';
import {View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import RootNavigator from './RootNavigator';
import SplashScreen from 'react-native-splash-screen';
import {AuthContextProvider} from '../context';
import {removeData} from '../services';

const MainRoutes = () => {
  useEffect(() => {
    const ac = new AbortController();
    SplashScreen.hide();
    removeData('token');
    removeData('firstConnection');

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
