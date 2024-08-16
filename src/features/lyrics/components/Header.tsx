import React from 'react';
import {Pressable, View} from 'react-native';
import tw from 'twrnc';
import {Button, Icon, Text} from '../../../theme/components';

type Props = {
  onBackPress: () => void;
  likeCount: number;
  hasLiked: boolean;
  soundtrack?: string;
  restricted?: boolean;
  onGoToWrite: () => void;
};

const Header = ({
  hasLiked,
  soundtrack,
  likeCount,
  restricted,
  onGoToWrite,
  onBackPress,
}: Props) => {
  return (
    <View style={tw`flex-row w-full items-center h-10 gap-3 justify-between`}>
      <Pressable onPress={onBackPress}>
        <Icon name="chevronBack" color="#fff" />
      </Pressable>

      <View className="items-end  flex-1">
        {restricted && <Text type="semiBold">+18</Text>}
      </View>
      <View style={{gap: 12}} className="flex-row">
        {soundtrack && (
          <View>
            <Button icon="music_user" variant="quiet" onPress={onGoToWrite} />
          </View>
        )}
        <View style={tw`items-center gap-1`}>
          <Icon name={hasLiked ? 'heartFilled' : 'heartOutline'} />
          <Text>{likeCount}</Text>
        </View>
      </View>
    </View>
  );
};

export default Header;
