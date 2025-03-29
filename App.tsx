import React from 'react';
import {ApolloProvider} from '@apollo/client';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import {Navigation} from '@navigation';
import {client} from '@services';
import {
  AuthContextProvider,
  ToastContextProvider,
  SoundProvider,
} from './src/context';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

const App = () => {
  return (
    <ApolloProvider client={client}>
      <SafeAreaProvider>
        <SoundProvider>
          <ToastContextProvider>
            <AuthContextProvider>
              <Navigation />
            </AuthContextProvider>
          </ToastContextProvider>
        </SoundProvider>
      </SafeAreaProvider>
    </ApolloProvider>
  );
};

export default App;
