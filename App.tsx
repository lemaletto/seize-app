import React, {useEffect} from 'react';
import {ApolloProvider} from '@apollo/client';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import TrackPlayer from 'react-native-track-player';
import {MainRoutes} from './src/navigations';
import {client} from './src/services';
import {
  AuthContextProvider,
  ToastContextProvider,
  ActionSheetProvider,
} from './src/context';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

const App = () => {
  useEffect(() => {
    (async () => {
      await TrackPlayer.setupPlayer();
    })();
  }, []);
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <ApolloProvider client={client}>
          <ToastContextProvider>
            <ActionSheetProvider>
              <AuthContextProvider>
                <MainRoutes />
              </AuthContextProvider>
            </ActionSheetProvider>
          </ToastContextProvider>
        </ApolloProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
