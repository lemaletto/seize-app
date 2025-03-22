import React from 'react';
import {View} from 'react-native';

import {Text} from '@theme/components';

export const VersionGuard = () => {
  return (
    <View
      style={{gap: 12}}
      className="absolute px-10 w-full h-full flex-1 bg-black items-center justify-center">
      <Text className="text-xl">Nouvelle Version disponible !</Text>
      <Text className="text-center">Mettez à jour l'application</Text>
    </View>
  );
};
