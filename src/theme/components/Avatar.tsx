import React, {useState} from 'react';
import {Image, View} from 'react-native';
import tw from 'twrnc';
import {User} from '../../generated';
import Text from './Text';
import Icon from './icons/Icon';
import {LinearGradient} from 'react-native-linear-gradient';
import {FallbackImage} from '../../shared/components';

type Props = {
  user?: User;
  size?: number;
  cache?: 'default' | 'reload' | 'force-cache' | 'only-if-cached';
  imageKey?: string;
};
const Avatar = ({user, cache, imageKey, size = 10}: Props) => {
  const [loading, setLoading] = useState(false);
  return (
    <View style={tw`w-${size} h-${size} overflow-hidden rounded-full`}>
      {user?.picture ? (
        <FallbackImage
          key={imageKey}
          cache={cache}
          image={user?.picture}
          style="h-full w-full"
          resizeMode="cover"
          loading={loading}
          setLoading={setLoading}
        />
      ) : (
        <View style={tw`w-full h-full rounded-full bg-[#393939] `}>
          <LinearGradient
            start={{x: 1, y: 0.1}}
            end={{x: 0.1, y: 0.9}}
            locations={[0.3, 0.9]}
            colors={['#282774', '#1b1a4a']}
            style={tw`w-full h-full rounded-lg flex-row items-center justify-center`}>
            {user?.firstName && user?.lastName ? (
              <Text type="bold" style={`uppercase text-[${size}px]`}>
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
