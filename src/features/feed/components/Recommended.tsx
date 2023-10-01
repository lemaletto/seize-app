import {View, ScrollView, TouchableOpacity} from 'react-native';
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
};
const Recommended = ({recommended, loading}: Props) => {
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
    <View>
      <Text type="semiBold" style="text-[18px] mx-4">
        Recommandé
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={tw`mt-4`}>
        {recommended.map((profile, id) => (
          <Animated.View entering={FadeIn} exiting={FadeOut} key={id}>
            <TouchableOpacity
              style={tw`items-center`}
              onPress={() => profile.id && goToProfile(profile.id)}>
              <View style={tw`flex-col items-center mx-2 gap-2`}>
                <Avatar user={profile as User} size={25} />
                <Fallback style="flex-0 w-22" loading={loading}>
                  <Text type="light" style="text-[12px]">
                    {profile.artistName}
                  </Text>
                </Fallback>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
};

export default Recommended;
