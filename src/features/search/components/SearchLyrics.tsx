import React, {Fragment} from 'react';
import tw from 'twrnc';
import {View, Image} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Badge, Text} from '../../../theme/components';
import {Lyrics, User} from '../../../generated';

type Props = {
  lyrics: Lyrics;
  user: User;
  onPress: () => void;
};

const SearchLyrics = ({lyrics, user, onPress}: Props) => {
  return (
    <TouchableOpacity style={tw`flex-row h-20`} onPress={onPress}>
      <View style={tw`flex-2`}>
        <View style={tw`w-full h-full rounded-lg overflow-hidden relative`}>
          <Image
            blurRadius={10}
            source={{uri: lyrics.picture}}
            resizeMode="cover"
            style={tw`w-full h-full`}
          />
        </View>
      </View>
      <View style={tw`flex-4 ml-2 justify-between`}>
        <View style={tw`flex-row items-center`}>
          <Text>
            {lyrics.title.length > 16
              ? `${lyrics.title.substring(0, 16)}...`
              : lyrics.title}
          </Text>
        </View>
        <View style={tw`flex-row items-center`}>
          <Text type="extraLight">{user.artistName}</Text>
        </View>
        <View style={tw`flex-row items-center`}>
          <Text type="thin" style="text-3">
            {lyrics.text.length} mesures
          </Text>
        </View>
        <View style={tw`flex-row items-center`}>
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
