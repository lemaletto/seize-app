import React, {useEffect} from 'react';
import {KeyboardAvoidingView, Platform, View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import RootNavigator from './RootNavigator';
import SplashScreen from 'react-native-splash-screen';
import {AuthContextProvider} from '../context';

const MainRoutes = () => {
  useEffect(() => {
    const ac = new AbortController();

    setTimeout(() => {
      // todo - here animations
      SplashScreen.hide();
    }, 3000);

    return function cleanup() {
      ac.abort();
    };
  }, []);

  return (
    <NavigationContainer>
      <AuthContextProvider>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{flex: 1}}>
          <View style={{flex: 1}}>
            <RootNavigator />
          </View>
        </KeyboardAvoidingView>
      </AuthContextProvider>
    </NavigationContainer>
  );
};

export default MainRoutes;
