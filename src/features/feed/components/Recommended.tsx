import {View, TouchableOpacity, FlatList} from 'react-native';
import tw from 'twrnc';
import {Avatar, Text} from '../../../theme/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';
import {GetRecommendedProfileQuery, User} from '../../../generated';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {Fallback} from '../../../shared/components';
import {useMe} from '../../../hooks';
import {PaginationList} from '../../../common';

type Props = {
  recommended: GetRecommendedProfileQuery['getRecommendedProfile'];
  loading: boolean;
  query: (limit: number) => Promise<any>;
};
const Recommended = ({recommended, loading, query}: Props) => {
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

  const renderItem = ({item: profile}: any) => (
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
  );
  return (
    <View style={tw`gap-3 mb-4`}>
      {recommended.length ? (
        <Text type="semiBold" style="text-[18px] mx-4">
          Recommandé
        </Text>
      ) : (
        <></>
      )}
      <PaginationList
        data={recommended}
        horizontal
        keyExtractor={({id}, index) => `${id}_${index}` || ''}
        renderItem={renderItem}
        loading={loading}
        query={query}
        arrayEmptyText={''}
      />
    </View>
  );
};

export default Recommended;
