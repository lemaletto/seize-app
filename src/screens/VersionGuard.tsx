import React from 'react';
import {SafeAreaView} from 'react-native';
import {Text} from '../theme/components';
import tw from 'twrnc';

const VersionGuard = () => {
  return (
    <SafeAreaView style={tw`flex-1 bg-black gap-4 items-center justify-center`}>
      <Text type="semiBold" style="text-[20px]">
        Nouvelle Version disponible !
      </Text>
      <Text>Mettez à jour l'application pour pouvoir l'utiliser</Text>
    </SafeAreaView>
  );
};

export default VersionGuard;
