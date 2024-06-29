import React from 'react';
import {View} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import tw from 'twrnc';
import {Avatar, Icon, Text} from '../../../theme/components';
import {User} from '../../../generated';

type Props = {
  user: User;
  onPress: () => void;
};
const SearchUser = ({user, onPress}: Props) => {
  return (
    <TouchableOpacity style={tw`flex-row items-center gap-3`} onPress={onPress}>
      <Avatar picture={user.picture} artistName={user.artistName} size={17} />
      <View style={tw`gap-1`}>
        <Text type="semiBold">{user.artistName}</Text>
        <View style={tw`flex-row items-center gap-1`}>
          <Icon name="heartOutline" size={14} />
          <Text style="text-[14px]">{user.points}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SearchUser;
