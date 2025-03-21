import React, {Fragment} from 'react';
import {View, Image, TouchableOpacity} from 'react-native';
import {Badge, Text} from '../../../theme/components';
import {Lyrics, User} from '../../../generated';

type Props = {
  lyrics: Lyrics;
  user: User;
  onPress: () => void;
};

const SearchLyrics = ({lyrics, user, onPress}: Props) => {
  return (
    <TouchableOpacity className="flex-row h-20" onPress={onPress}>
      <View className="flex-2">
        <View className="w-full h-full rounded-lg overflow-hidden relative">
          <Image
            blurRadius={10}
            source={{uri: lyrics.picture}}
            resizeMode="cover"
            className="w-full h-full"
          />
        </View>
      </View>
      <View className="flex-4 ml-2 justify-between">
        <View className="flex-row items-center">
          <Text>
            {lyrics.title.length > 16
              ? `${lyrics.title.substring(0, 16)}...`
              : lyrics.title}
          </Text>
        </View>
        <View className="flex-row items-center">
          <Text type="extraLight">{user.artistName}</Text>
        </View>
        <View className="flex-row items-center">
          <Text type="thin" style="text-3">
            {lyrics.text.length} mesures
          </Text>
        </View>
        <View className="flex-row items-center">
          {lyrics.hashtags?.map((hT, index) =>
            index < 2 ? (
              <Badge key={index} state="Active" text={hT} style="mr-2" />
            ) : (
              <Fragment key={index} />
            ),
          )}
          {lyrics.hashtags?.length > 2 && (
            <Badge
              state="Default"
              text={`and ${lyrics.hashtags.length - 2} more`}
            />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SearchLyrics;
