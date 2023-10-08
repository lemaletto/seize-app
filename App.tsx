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
import {GestureHandlerRootView} from 'react-native-gesture-handler';

const App = () => {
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
