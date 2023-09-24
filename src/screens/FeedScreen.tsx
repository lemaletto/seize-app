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
  GetFeedResponse,
  GetRecommendedProfileQuery,
  GetTopLikedLyricsQuery,
  GetUserByIdQuery,
  GetUserByIdQueryVariables,
} from '../generated';
import {
  GET_FEED,
  GET_RECOMMENDED_PROFILE,
  GET_TOP_LIKED_LYRICS,
} from '../features/feed';
import {useToast} from '../context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GET_USER_BY_ID} from '../features/user';
import {useMe} from '../hooks';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();
  const {bottom} = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [limit, setLimit] = useState<number>(20);
  const [topLikedUserName, setTopLikedUserName] = useState('');
  const {me} = useMe();

  const [getFeed, {data: getFeedData, loading: feedLoading}] =
    useLazyQuery<GetFeedQuery>(GET_FEED, {fetchPolicy: 'network-only'});

  const [
    getTopLikedLyrics,
    {data: getTopLikedLyricsData, loading: getTopLikedLyricsLoading},
  ] = useLazyQuery<GetTopLikedLyricsQuery>(GET_TOP_LIKED_LYRICS);

  const [
    getRecommendedProfile,
    {data: getRecommendedProfileData, loading: getRecommendedProfileLoading},
  ] = useLazyQuery<GetRecommendedProfileQuery>(GET_RECOMMENDED_PROFILE, {
    fetchPolicy: 'network-only',
  });

  const [getUserById] = useLazyQuery<
    GetUserByIdQuery,
    GetUserByIdQueryVariables
  >(GET_USER_BY_ID);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(async () => {
      await fetchFeed();
      await fetchRecommendedProfile();
      await getTopLikedLyrics();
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

  const fetchTopLikedLyrics = async () => {
    try {
      await getTopLikedLyrics();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  useEffect(() => {
    (async () => {
      await fetchFeed();
      await fetchRecommendedProfile();
      await fetchTopLikedLyrics();
    })();
  }, []);

  const feedData = useMemo(() => {
    return getFeedData?.getFeed as GetFeedResponse[];
  }, [getFeedData?.getFeed]);

  const recommendedData = useMemo(() => {
    return getRecommendedProfileData?.getRecommendedProfile || [];
  }, [getRecommendedProfileData?.getRecommendedProfile]);

  const topLikedLyrics = useMemo(() => {
    return getTopLikedLyricsData?.getTopLikedLyrics || null;
  }, [getTopLikedLyricsData?.getTopLikedLyrics]);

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

  const renderTopLikedLyrics = () => {
    if (getTopLikedLyricsLoading) {
      return <Skeleton height={10} width="100%" />;
    }

    if (topLikedLyrics) {
      return (
        <View style={tw`gap-6 flex-1`}>
          <Text style="text-center" type="AlexBrush">
            {topLikedLyrics.text[0].line} - {topLikedLyrics.title}
          </Text>
          <View style={tw`flex-row gap-1 justify-center`}>
            <Text style="" type="AlexBrush">
              by
            </Text>
            <Text
              onPress={() => {
                if (me.id === topLikedLyrics.userId) {
                  navigation.navigate('UserScreen');
                } else {
                  navigation.navigate('ProfileScreen', {
                    data: {
                      userId: topLikedLyrics.userId,
                    },
                  });
                }
              }}
              style="text-[#7D7AFF]"
              type="AlexBrush">
              {me.id === topLikedLyrics.userId ? 'me' : topLikedUserName}
            </Text>
          </View>
        </View>
      );
    }
    return (
      <Text type="AlexBrush" style="text-center">
        No one yet, be the one !
      </Text>
    );
  };

  useEffect(() => {
    (async () => {
      if (topLikedLyrics) {
        const {data} = await getUserById({
          variables: {userId: topLikedLyrics.userId},
        });
        const topLikedLyricsUserNameData =
          data?.getUserById?.artistName || 'Unknown artist...';
        setTopLikedUserName(topLikedLyricsUserNameData);
      }
    })();
  }, [topLikedLyrics]);

  return (
    <Layout variant="secondary">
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
          {recommendedData.length > 0 && (
            <Recommended
              loading={getRecommendedProfileLoading}
              recommended={recommendedData}
            />
          )}
          <View>
            <Card
              image={imgs.dark_room}
              sideImage
              onPress={() => navigation.navigate('WriteScreen')}
              text="ÉCRIRE"
            />
          </View>
        </View>

        <View style={tw`flex-1`}>
          <Gutter>
            <View style={tw`mt-10`}>
              <Text type="semiBold" style="text-2xl mb-10">
                Top Line of the day
              </Text>
              {/*// todo -  put this in another component */}
              {renderTopLikedLyrics()}
            </View>
          </Gutter>
        </View>

        <View style={tw`flex-1`}>
          <Gutter>
            <View style={tw`mt-10`}>
              <Text type="semiBold" style="text-2xl mb-10">
                Top Lyrics
              </Text>
              <View style={tw`gap-6`}>{renderLyrics()}</View>
            </View>
          </Gutter>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default FeedScreen;
