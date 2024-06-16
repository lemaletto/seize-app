import React from 'react';
import {View} from 'react-native';
import tw from 'twrnc';
import {Lyrics, User} from '../../../generated';
import {Text} from '../../../theme/components';
import {RootNavigationProp} from '../../../types';
import {useNavigation} from '@react-navigation/native';
import {useMe} from '../../../hooks';

type Props = {
  lyrics: Lyrics;
  user?: User;
};
const TopLikedLyrics = ({lyrics, user}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  const {me} = useMe();

  return (
    <View style={tw`gap-6 flex-1`}>
      <Text
        style="text-center"
        type="AlexBrush"
        onPress={() => {
          navigation.navigate('LyricsScreen', {data: {lyricsId: lyrics.id}});
        }}>
        {lyrics.text[0].line} - {lyrics.title}
      </Text>
      <View style={tw`flex-row gap-1 justify-center`}>
        <Text style="" type="AlexBrush">
          by
        </Text>
        <Text
          onPress={() => {
            if (me.id === lyrics.userId) {
              navigation.navigate('UserScreen');
            } else {
              navigation.navigate('ProfileScreen', {
                data: {
                  userId: lyrics.userId,
                },
              });
            }
          }}
          style="text-[#7D7AFF]"
          type="AlexBrush">
          {me.id === lyrics.userId
            ? 'me'
            : user?.artistName ||
              "Seems like this lyrics doesn't have an author"}
        </Text>
      </View>
    </View>
  );
};

export default TopLikedLyrics;
