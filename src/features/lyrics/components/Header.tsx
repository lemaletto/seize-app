import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import tw from 'twrnc';
import {Icon, Text} from '../../../theme/components';

type Props = {
  onBackPress: () => void;
  onLikePress: () => void;
  likeCount: number;
};

const Header = ({onBackPress, onLikePress, likeCount}: Props) => {
  return (
    <View style={tw`flex-row justify-between w-full items-center h-10`}>
      <TouchableOpacity onPress={onBackPress}>
        <Icon name="chevronBack" size={30} />
      </TouchableOpacity>
      <View style={tw`items-center gap-1`}>
        <Icon name="heartOutline" />
        <Text>{likeCount}</Text>
      </View>
    </View>
  );
};

export default Header;
