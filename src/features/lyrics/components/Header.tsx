import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import tw from 'twrnc';
import {Icon, Text} from '../../../theme/components';

type Props = {
  onBackPress: () => void;
  likeCount: number;
  hasLiked: boolean;
  restricted?: boolean;
};

const Header = ({hasLiked, onBackPress, likeCount, restricted}: Props) => {
  return (
    <View style={tw`flex-row justify-between w-full items-center h-10`}>
      <TouchableOpacity onPress={onBackPress}>
        <Icon name="chevronBack" size={20} />
      </TouchableOpacity>
      {restricted && <Text type="semiBold">+18</Text>}
      <View style={tw`items-center gap-1`}>
        <Icon name={hasLiked ? 'heartFilled' : 'heartOutline'} />
        <Text>{likeCount}</Text>
      </View>
    </View>
  );
};

export default Header;
