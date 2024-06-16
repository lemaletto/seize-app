import {View, TouchableOpacity, FlatList} from 'react-native';
import tw from 'twrnc';
import {Avatar, Text} from '../../../theme/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';
import {GetRecommendedProfileQuery, User} from '../../../generated';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {Fallback} from '../../../shared/components';
import {useMe} from '../../../hooks';

type Props = {
  recommended: GetRecommendedProfileQuery['getRecommendedProfile'];
  loading: boolean;
  onEndReach?: () => void;
};
const Recommended = ({recommended, loading, onEndReach}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  const {me} = useMe();
  const goToProfile = (userId: string) => {
    if (me.id === userId) {
      return navigation.navigate('UserScreen');
    }
    navigation.navigate('ProfileScreen', {
      data: {
        userId: userId,
      },
    });
  };
  return (
    <View style={tw`gap-3 mb-4`}>
      {recommended.length ? (
        <Text type="semiBold" style="text-[18px] mx-4">
          Recommandé
        </Text>
      ) : (
        <></>
      )}
      <FlatList
        data={recommended}
        onEndReached={onEndReach}
        horizontal
        keyExtractor={({id}, index) => `${id}_${index}` || ''}
        renderItem={({item: profile}) => (
          <Animated.View entering={FadeIn} exiting={FadeOut}>
            <TouchableOpacity
              style={tw`items-center`}
              onPress={() => profile.id && goToProfile(profile.id)}>
              <View style={tw`flex-col items-center mx-2 gap-2`}>
                <Avatar
                  artistName={profile.artistName}
                  picture={profile.picture}
                  size={25}
                />
                <Fallback style="flex-0 w-22" loading={loading}>
                  <Text type="light" style="text-[12px]">
                    {profile.artistName}
                  </Text>
                </Fallback>
              </View>
            </TouchableOpacity>
          </Animated.View>
        )}
      />
    </View>
  );
};

export default Recommended;
