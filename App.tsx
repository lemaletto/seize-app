import React from 'react';
import {ApolloProvider} from '@apollo/client';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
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
    <GestureHandlerRootView style={{flex: 1}}>
      <ApolloProvider client={client}>
        <SafeAreaProvider>
          <BottomSheetModalProvider>
            <ActionSheetProvider>
              <ToastContextProvider>
                <AuthContextProvider>
                  <MainRoutes />
                </AuthContextProvider>
              </ToastContextProvider>
            </ActionSheetProvider>
          </BottomSheetModalProvider>
        </SafeAreaProvider>
      </ApolloProvider>
    </GestureHandlerRootView>
  );
};

export default App;
