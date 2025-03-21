import {Image, TouchableOpacity, View} from 'react-native';
import {Lyrics, User} from '../../../generated';
import {Text} from '../../../theme/components';
import {RootNavigationProp} from '../../../navigation';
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
    <TouchableOpacity
      onPress={() =>
        navigation.navigate('Lyrics', {data: {lyricsId: lyrics.id}})
      }
      style={{gap: 8}}
      className="flex-1 flex-row w-full rounded-lg items-center justify-center">
      <Image
        src={lyrics.picture}
        resizeMode="cover"
        className="w-full h-full absolute top-0 rounded-lg"
      />
      <View
        style={{gap: 4}}
        className="w-9/12 overflow-hidden items-center justify-center flex-row">
        <Text
          numberOfLines={1}
          style={`text-lg ${lyrics.title.length > 20 ? 'flex-1' : ''}`}
          type="Asar">
          {lyrics.title}
        </Text>
        <Text style="text-lg" type="AlexBrush">
          by
        </Text>
        <Text
          onPress={e => {
            e?.stopPropagation();
            if (me.id === lyrics.userId) {
              navigation.navigate('User');
            } else {
              navigation.navigate('Profile', {
                data: {
                  userId: lyrics.userId,
                },
              });
            }
          }}
          style="text-[#7D7AFF] text-lg"
          type="AlexBrush">
          {me.id === lyrics.userId ? 'me' : user?.artistName || 'No author'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default TopLikedLyrics;
