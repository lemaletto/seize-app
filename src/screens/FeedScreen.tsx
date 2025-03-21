import {useCallback, useEffect, useLayoutEffect, useState} from 'react';
import {
  View,
  ListRenderItemInfo,
  RefreshControl,
  Text as RNText,
} from 'react-native';
// todo - use FlashList instead
import {FlatList} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {FeedHeader, LyricsPreview} from '../features/feed/components';
import {Layout, Text, Card, Gutter, Loader} from '../theme/components';
import {RootNavigationProp} from '../navigation';
import {useLazyQuery} from '@apollo/client';
import {
  GetFeedQuery,
  GetFeedQueryVariables,
  GetFeedResponse,
} from '../generated';
import {GET_FEED} from '../features/feed';
import {
  TopLikedLyricsContainer,
  RecommendedProfileContainer,
} from '../features/feed';
import {images} from '../theme/images';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();

  const [preventFetch, setPreventFetch] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useSharedValue(0);

  const [getFeed, {data: feedData, loading: feedLoading, fetchMore}] =
    useLazyQuery<GetFeedQuery, GetFeedQueryVariables>(GET_FEED, {
      fetchPolicy: 'cache-and-network',
    });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setPreventFetch(false);
    setTimeout(async () => {
      await query(0);
      setRefreshing(false);
    }, 1000);
  }, []);

  const query = async (offset: number) => {
    return await getFeed({
      variables: {
        offset,
      },
    });
  };

  useEffect(() => {
    (async () => {
      const res = await getFeed({
        variables: {
          offset: 0,
        },
      });

      if (res.data?.getFeed && res.data?.getFeed.length < 5) {
        setPreventFetch(true);
      }
    })();
  }, []);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (e: {contentOffset: {y: number}}) => {
      if (feedData?.getFeed.length !== 0) {
        scrollY.value = e.contentOffset.y;
      }
    },
  });

  useLayoutEffect(() => {
    navigation.setOptions({
      title: '',
      headerStyle: {
        backgroundColor: '#0F1112',
      },
      header: () => {
        return <FeedHeader scrollY={scrollY} />;
      },
      headerShadowVisible: false,
    });
  }, [navigation]);

  const renderItem = ({item}: ListRenderItemInfo<GetFeedResponse>) => {
    if (!item) return <></>;

    return (
      <Gutter style="h-auto">
        <LyricsPreview user={item.user} lyrics={item.lyrics} />
      </Gutter>
    );
  };

  const renderHeader = () => {
    return (
      <View>
        <View className="mb-4">
          <RecommendedProfileContainer />
        </View>
        <View className="mb-10">
          <Card
            image={images.dark_room}
            sideImage
            onPress={() => navigation.navigate('WriteScreen', {})}
            text="ÉCRIRE"
          />
        </View>
        <Text type="semiBold" style="text-[18px] mx-4 mb-6">
          Top lyrics of the day
        </Text>
        <Gutter style="h-22 mb-6">
          <TopLikedLyricsContainer />
        </Gutter>
      </View>
    );
  };

  const more = () => {
    if (!feedData?.getFeed || preventFetch) {
      return;
    }

    fetchMore<GetFeedQuery, GetFeedQueryVariables>({
      variables: {
        offset: feedData.getFeed.length || 0,
      },
      updateQuery: (prev, {fetchMoreResult}) => {
        if (!fetchMoreResult) {
          setPreventFetch(true);
          return prev;
        }

        if (fetchMoreResult.getFeed.length < 5) {
          setPreventFetch(true);
        }
        return Object.assign({}, prev, {
          getFeed: [...prev.getFeed, ...fetchMoreResult.getFeed],
        });
      },
    });
  };

  const onEndReached = ({distanceFromEnd}: {distanceFromEnd: number}) => {
    if (
      feedData?.getFeed.length === 0 ||
      distanceFromEnd < 0 ||
      feedLoading ||
      preventFetch
    ) {
      return;
    }
    more();
  };

  const refreshControl = () => {
    return (
      <RefreshControl
        tintColor="#fff"
        refreshing={refreshing}
        onRefresh={onRefresh}
      />
    );
  };

  return (
    <Layout variant="secondary" top={false}>
      <Animated.FlatList
        onScroll={onScroll}
        className="pt-10"
        data={feedData?.getFeed || []}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item?.lyrics?.id}_${index}`}
        ListHeaderComponent={renderHeader()}
        ItemSeparatorComponent={() => <View style={tw`h-10`} />}
        refreshControl={refreshControl()}
        refreshing={refreshing}
        onEndReachedThreshold={0.3}
        onEndReached={onEndReached}
        ListFooterComponent={() =>
          feedLoading ? (
            <View className="items-center justify-center">
              <Loader />
            </View>
          ) : feedData?.getFeed.length === 0 ? (
            <View className="items-center justify-center">
              <Text type="AlexBrush" style="text-center">
                Start by adding new people
              </Text>
            </View>
          ) : (
            <View className="h-[200px] items-center justify-center" />
          )
        }
      />
    </Layout>
  );
};

export default FeedScreen;
