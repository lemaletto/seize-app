import React, {useEffect} from 'react';
import {View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import RootNavigator from './RootNavigator';
import {AuthContextProvider} from '../context';

const MainRoutes = () => {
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
