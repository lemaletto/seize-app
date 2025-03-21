import React from 'react';
import {ApolloProvider} from '@apollo/client';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {GestureHandlerRootView} from 'react-native-gesture-handler';

import {Navigation} from '@navigation';
import {client} from '@services';
import {
  AuthContextProvider,
  ToastContextProvider,
  ActionSheetProvider,
  SoundProvider,
} from './src/context';
import 'react-native-gesture-handler';
import 'react-native-reanimated';

const App = () => {
  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <BottomSheetModalProvider>
        <ApolloProvider client={client}>
          <SafeAreaProvider>
            <SoundProvider>
              <ActionSheetProvider>
                <ToastContextProvider>
                  <AuthContextProvider>
                    <Navigation />
                  </AuthContextProvider>
                </ToastContextProvider>
              </ActionSheetProvider>
            </SoundProvider>
          </SafeAreaProvider>
        </ApolloProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

export default App;
