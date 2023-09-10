import {useCallback, useEffect, useMemo, useState} from 'react';
import {View, ScrollView, RefreshControl} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {LyricsPreview, Recommended} from '../features/feed/components';
import {Gutter, Layout, Card, Text, Skeleton} from '../theme/components';
import {RootNavigationProp} from '../types';
import {useLazyQuery} from '@apollo/client';
import {imgs} from '../theme/image';
import {
  GetFeedQuery,
  GetFeedQueryVariables,
  GetFeedResponse,
  GetRecommendedProfileQuery,
  GetRecommendedProfileQueryVariables,
} from '../generated';
import {GET_FEED, GET_RECOMMENDED_PROFILE} from '../features/feed';
import {useToast} from '../context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();
  const {bottom} = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [limit, setLimit] = useState<number>(20);

  const [getFeed, {data: getFeedData, loading: feedLoading}] = useLazyQuery<
    GetFeedQuery,
    GetFeedQueryVariables
  >(GET_FEED, {fetchPolicy: 'network-only'});

  const [
    getRecommendedProfile,
    {data: getRecommendedProfileData, loading: getRecommendedProfileLoading},
  ] = useLazyQuery<
    GetRecommendedProfileQuery,
    GetRecommendedProfileQueryVariables
  >(GET_RECOMMENDED_PROFILE, {fetchPolicy: 'network-only'});

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(async () => {
      await fetchFeed();
      await fetchRecommendedProfile();
      setRefreshing(false);
    }, 2000);
  }, []);

  const fetchFeed = async () => {
    try {
      await getFeed({
        variables: {
          limit,
        },
      });
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const fetchRecommendedProfile = async () => {
    try {
      await getRecommendedProfile();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  useEffect(() => {
    (async () => {
      await fetchFeed();
      await fetchRecommendedProfile();
    })();
  }, []);

  const feedData = useMemo(() => {
    return getFeedData?.getFeed as GetFeedResponse[];
  }, [getFeedData?.getFeed]);

  const recommendedData = useMemo(() => {
    return getRecommendedProfileData?.getRecommendedProfile || [];
  }, [getRecommendedProfileData?.getRecommendedProfile]);

  const renderLyrics = () => {
    if (feedLoading) {
      return [1, 2, 3, 4].map(item => (
        <Skeleton height={200} width="100%" key={item} />
      ));
    }

    if (!feedData || feedData.length === 0) {
      return (
        <View style={tw`items-center h-full gap-10`}>
          <Text>Start by adding new people !</Text>
        </View>
      );
    }

    return feedData.map(({lyrics, user}, index) =>
      lyrics && user ? (
        <LyricsPreview user={user} lyrics={lyrics} key={index} />
      ) : (
        <></>
      ),
    );
  };

  return (
    <Layout variant="secondary">
      <Gutter>
        <ScrollView
          style={tw`mb-[${bottom + 50}]`}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              tintColor="#fff"
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }>
          <View style={tw`mt-10`}>
            <View>
              {recommendedData.length > 0 && (
                <Recommended
                  loading={getRecommendedProfileLoading}
                  recommended={recommendedData}
                />
              )}
              <View style={tw`mt-10`}>
                <View>
                  <Card
                    image={imgs.dark_room}
                    sideImage
                    onPress={() => navigation.navigate('WriteScreen')}
                    text="ÉCRIRE"
                  />
                </View>
              </View>
            </View>
          </View>
          <View style={tw`mt-10`}>
            <Text type="semiBold" style="text-2xl mb-10">
              Top Lyrics
            </Text>
            <View style={tw`gap-6`}>{renderLyrics()}</View>
          </View>
        </ScrollView>
      </Gutter>
    </Layout>
  );
};

export default FeedScreen;
