import React from 'react';
import {Image, View} from 'react-native';
import tw from 'twrnc';
import {User} from '../../generated';
import Text from './Text';
import Icon from './icons/Icon';
import {LinearGradient} from 'react-native-linear-gradient';

type Props = {
  user?: User;
  size?: number;
};
const Avatar = ({user, size = 10}: Props) => {
  return (
    <View style={tw`w-${size} h-${size} overflow-hidden rounded-full`}>
      {user?.picture ? (
        <Image
          source={{uri: user?.picture}}
          style={tw`h-full w-full`}
          resizeMode="cover"
        />
      ) : (
        <View style={tw`w-full h-full rounded-full bg-[#393939] `}>
          <LinearGradient
            start={{x: 1, y: 0.1}}
            end={{x: 0.1, y: 0.9}}
            locations={[0.3, 0.9]}
            colors={['#211dee', '#615eff']}
            style={tw`w-full h-full rounded-lg flex-row items-center justify-center`}>
            {user?.firstName && user?.lastName ? (
              <Text type="MontserratBold" style="uppercase text-xl">
                {user?.firstName[0]} {user?.lastName[0]}
              </Text>
            ) : (
              <Icon name="user" />
            )}
          </LinearGradient>
        </View>
      )}
    </View>
  );
};

export default Avatar;
