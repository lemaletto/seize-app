import {View} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';

import {Routes} from './Routes';
import {AuthContextProvider} from '../context';

export const Navigation = () => {
  return (
    <NavigationContainer>
      <AuthContextProvider>
        <View style={{flex: 1}}>
          <Routes />
        </View>
      </AuthContextProvider>
    </NavigationContainer>
  );
};
