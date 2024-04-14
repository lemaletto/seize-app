import {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  NativeSyntheticEvent,
  NativeScrollEvent,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {
  LyricsPreview,
  Recommended,
  TopLikedLyrics,
} from '../features/feed/components';
import {Gutter, Layout, Card, Text, Skeleton} from '../theme/components';
import {RootNavigationProp} from '../types';
import {useLazyQuery} from '@apollo/client';
import {imgs} from '../theme/image';
import {
  GetFeedQuery,
  GetFeedResponse,
  GetRecommendedProfileQuery,
  GetTopLikedLyricsQuery,
  User,
} from '../generated';
import {
  GET_FEED,
  GET_RECOMMENDED_PROFILE,
  GET_TOP_LIKED_LYRICS,
} from '../features/feed';
import {useToast} from '../context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();
  const {bottom} = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // limits
  const [feedLimit, setFeedLimit] = useState<number>(20);
  const [recommendedLimit, setRecommendedLimit] = useState<number>(20);

  const scrollViewRef = useRef<ScrollView>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const [feed, setFeed] = useState<GetFeedResponse[]>();
  const [recommended, setRecommended] = useState<
    GetRecommendedProfileQuery['getRecommendedProfile']
  >([]);

  const [getFeed, {loading: feedLoading, fetchMore: fetchMoreFeed}] =
    useLazyQuery<GetFeedQuery>(GET_FEED, {
      fetchPolicy: 'network-only',
    });

  const [
    getTopLikedLyrics,
    {data: getTopLikedLyricsData, loading: getTopLikedLyricsLoading},
  ] = useLazyQuery<GetTopLikedLyricsQuery>(GET_TOP_LIKED_LYRICS, {
    fetchPolicy: 'network-only',
  });

  const [
    getRecommendedProfile,
    {
      loading: getRecommendedProfileLoading,
      fetchMore: fetchMoreRecommendedProfile,
    },
  ] = useLazyQuery<GetRecommendedProfileQuery>(GET_RECOMMENDED_PROFILE, {
    fetchPolicy: 'network-only',
  });

  useEffect(() => {
    (async () => {
      await fetchFeed();
      await fetchRecommendedProfile();
      await fetchTopLikedLyrics();
    })();
  }, []);

  useEffect(() => {
    (async () => {
      console.log({feedLimit, feedLoading});
      if (feedLimit > 20 && !feedLoading) {
        const {data} = await fetchMoreFeed({
          variables: {
            limit: feedLimit,
          },
        });

        const feedData = data.getFeed || [];

        console.log(feedData.length, {feedLimit});

        setFeed(feedData as GetFeedResponse[]);
        if (feedData.length < 20) {
          setFeedLimit(20);
        }
      }
    })();
  }, [feedLimit, feedLoading]);

  useEffect(() => {
    (async () => {
      if (recommendedLimit > 20 && !getRecommendedProfileLoading) {
        const {data} = await fetchMoreRecommendedProfile({
          variables: {
            limit: recommendedLimit,
          },
        });
        if (data.getRecommendedProfile) {
          setRecommended(data.getRecommendedProfile || []);
        }
      }
    })();
  }, [feedLimit, feedLoading]);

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
    console.log({feedLoading});
    if (feedLoading) {
      return;
    }
    try {
      const {data} = await getFeed({
        variables: {
          limit: feedLimit,
        },
      });

      if (data?.getFeed) {
        setFeed(data.getFeed as GetFeedResponse[]);
      }
    } catch (error) {
      display('error', 'An Error Occured...');
    }
  };

  const fetchRecommendedProfile = async () => {
    try {
      const {data} = await getRecommendedProfile({
        variables: {
          limit: recommendedLimit,
        },
      });

      if (data?.getRecommendedProfile) {
        setRecommended(data.getRecommendedProfile);
      }
    } catch (error) {
      display('error', 'An Error Occured...');
    }
  };

  const fetchTopLikedLyrics = async () => {
    try {
      await getTopLikedLyrics();
    } catch (error) {
      display('error', 'An Error Occured...');
    }
  };

  const topLikedLyrics = useMemo(() => {
    return getTopLikedLyricsData?.getTopLikedLyrics || null;
  }, [getTopLikedLyricsData?.getTopLikedLyrics]);

  const renderLyrics = () => {
    if (feedLoading) {
      return [1, 2, 3, 4].map(item => (
        <Skeleton height={200} width="100%" key={item} />
      ));
    }

    if (!feed || feed.length === 0) {
      return (
        <View style={tw`items-center h-full gap-10`}>
          <Text>Start by adding new people !</Text>
        </View>
      );
    }

    return feed.map(({lyrics, user}, index) =>
      lyrics && user ? (
        <LyricsPreview user={user} lyrics={lyrics} key={index} />
      ) : (
        <Fragment key={index} />
      ),
    );
  };

  const renderTopLikedLyrics = () => {
    if (getTopLikedLyricsLoading) {
      return (
        <View style={tw`w-1/2 mx-auto`}>
          <Skeleton height={10} width="100%" />
        </View>
      );
    }

    if (topLikedLyrics && topLikedLyrics.lyrics) {
      return (
        <TopLikedLyrics
          lyrics={topLikedLyrics.lyrics}
          user={topLikedLyrics.user}
        />
      );
    }
    return (
      <Text type="AlexBrush" style="text-center">
        No one yet, be the one !
      </Text>
    );
  };
  const handleScroll = async (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const contentHeight = event.nativeEvent.contentSize.height;
    const layoutHeight = event.nativeEvent.layoutMeasurement.height;

    // Check if we have reached the end of the ScrollView
    if (offsetY >= contentHeight - layoutHeight) {
      clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(async () => {
        setFeedLimit(prev => (prev += 60));
      }, 1500);
    }
  };

  return (
    <Layout variant="secondary">
      <ScrollView
        ref={scrollViewRef}
        onScroll={handleScroll}
        scrollEventThrottle={100}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            tintColor="#fff"
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }>
        <View style={tw`mt-10`}>
          {recommended.length > 0 && (
            <Recommended
              onEndReach={() => {
                if (recommended.length < 20) return;
                setRecommendedLimit(prev => (prev += 20));
              }}
              loading={getRecommendedProfileLoading}
              recommended={recommended}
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
              {renderTopLikedLyrics()}
            </View>
          </Gutter>
        </View>

        <View style={tw`flex-1 mb-[${bottom + 50}]`}>
          <Gutter>
            <View style={tw`mt-10`}>
              <Text type="semiBold" style="text-2xl mb-10">
                Top Lyrics
              </Text>
              <View style={tw`gap-6 mb-3`}>{renderLyrics()}</View>
              {feedLoading && <ActivityIndicator size={40} />}
            </View>
          </Gutter>
        </View>
      </ScrollView>
    </Layout>
  );
};

export default FeedScreen;
