import {useLazyQuery} from '@apollo/client';
import React, {useEffect, useState} from 'react';
import {
  GetRecommendedProfileQuery,
  GetRecommendedProfileQueryVariables,
} from '../../../generated';
import {GET_RECOMMENDED_PROFILE} from '../queries';
import {View, FlatList} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../navigation';
import tw from 'twrnc';
import {Avatar, Text} from '../../../theme/components';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {Fallback} from '../../../shared/components';
import {useMe} from '../../../hooks';

export const RecommendedProfileContainer = () => {
  const [getRecommendedProfile, {data, loading, fetchMore}] = useLazyQuery<
    GetRecommendedProfileQuery,
    GetRecommendedProfileQueryVariables
  >(GET_RECOMMENDED_PROFILE);
  const navigation = useNavigation<RootNavigationProp>();
  const {me} = useMe();
  const [preventFetch, setPreventFetch] = useState(false);

  const fetchRecommendedProfile = async (offset: number) => {
    return await getRecommendedProfile({
      variables: {
        offset,
      },
    });
  };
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

  useEffect(() => {
    (async () => {
      const res = await fetchRecommendedProfile(0);

      if (
        res.data?.getRecommendedProfile &&
        res.data?.getRecommendedProfile.length < 5
      ) {
        setPreventFetch(true);
      }
    })();
  }, []);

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

  const more = () => {
    if (!data?.getRecommendedProfile || preventFetch) {
      return;
    }

    fetchMore<GetRecommendedProfileQuery, GetRecommendedProfileQueryVariables>({
      variables: {
        offset: data?.getRecommendedProfile.length || 0,
      },
      updateQuery: (prev, {fetchMoreResult}) => {
        if (!fetchMoreResult) {
          setPreventFetch(true);
          return prev;
        }

        if (fetchMoreResult.getRecommendedProfile.length < 5) {
          setPreventFetch(true);
        }
        return Object.assign({}, prev, {
          getRecommendedProfile: [
            ...prev.getRecommendedProfile,
            ...fetchMoreResult.getRecommendedProfile,
          ],
        });
      },
    });
  };

  const onEndReached = ({distanceFromEnd}: {distanceFromEnd: number}) => {
    if (
      data?.getRecommendedProfile.length === 0 ||
      distanceFromEnd < 0 ||
      loading
    ) {
      return;
    }
    more();
  };

  return (
    <View style={tw`gap-3`}>
      {data?.getRecommendedProfile.length ? (
        <Text type="semiBold" style="text-[18px] mx-4">
          Recommandé
        </Text>
      ) : (
        <></>
      )}
      <FlatList
        data={data?.getRecommendedProfile || []}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={({id}, index) => `${id}_${index}` || ''}
        renderItem={renderItem}
        onEndReachedThreshold={0.3}
        onEndReached={onEndReached}
      />
    </View>
  );
};
