import React from 'react';
import {ApolloProvider} from '@apollo/client';
import {SafeAreaProvider} from 'react-native-safe-area-context';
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
  return (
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
  );
};

export default App;
