import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Avatar, Icon, Text} from '../../../theme/components';
import {User} from '../../../generated';

type Props = {
  user: User;
  onPress: () => void;
};
const SearchUser = ({user, onPress}: Props) => {
  return (
    <TouchableOpacity className="flex-row items-center gap-3" onPress={onPress}>
      <Avatar picture={user.picture} artistName={user.artistName} size={17} />
      <View className="gap-1">
        <Text type="semiBold">{user.artistName}</Text>
        <View className="flex-row items-center gap-1">
          <Icon name="heartOutline" size={14} />
          <Text style="text-[14px]">{user.points}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SearchUser;
