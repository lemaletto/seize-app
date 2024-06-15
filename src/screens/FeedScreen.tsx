import {useCallback, useEffect, useState} from 'react';
import {View, ListRenderItemInfo, RefreshControl} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {LyricsPreview} from '../features/feed/components';
import {Layout, Text, Card, Gutter, Icon, Loader} from '../theme/components';
import {RootNavigationProp} from '../types';
import {useLazyQuery} from '@apollo/client';
import {GetFeedQuery, GetFeedResponse} from '../generated';
import {GET_FEED} from '../features/feed';
import {useToast} from '../context';
import {
  TopLikedLyricsContainer,
  RecommendedProfileContainer,
} from '../features/feed';
import {imgs} from '../theme/image';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const {display} = useToast();
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // limits
  const [feedLimit, setFeedLimit] = useState<number>(10);
  const [preventFetch, setPreventFetch] = useState(false);
  const [feed, setFeed] = useState<GetFeedQuery['getFeed']>([]);

  console.log({preventFetch});
  const [getFeed, {loading: feedLoading}] = useLazyQuery<GetFeedQuery>(
    GET_FEED,
    {fetchPolicy: 'no-cache'},
  );

  useEffect(() => {
    (async () => {
      const res = await fetchFeed();
      const feedData = res?.data?.getFeed || [];

      if (feedData) {
        setFeed(feedData);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      if (feedLimit > 10) {
        const res = await fetchFeed(feedLimit);
        const feedData = res?.data?.getFeed || [];

        const newFeeds = feedData.filter((_, index) => index > feed.length - 1);

        if (newFeeds.length === 0) {
          setPreventFetch(true);
          return;
        }

        setPreventFetch(false);
        setFeed(prev => [...prev, ...newFeeds]);
      }
    })();
  }, [feedLimit]);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(async () => {
      const res = await fetchFeed();
      const feedData = res?.data?.getFeed || [];
      setFeed(feedData);
      setFeedLimit(10);
      setRefreshing(false);
    }, 1000);
  }, []);

  const fetchFeed = async (limit: number = 10) => {
    if (feedLoading) {
      return null;
    }

    try {
      return await getFeed({
        variables: {
          limit,
        },
      });
    } catch (error) {
      display('error', 'An Error Occured...');
    }
  };

  const renderItem = ({item}: ListRenderItemInfo<GetFeedResponse>) => {
    if (!feed.length) {
      return (
        <View style={tw`items-center h-full gap-10`}>
          <Text>Start by adding new people !</Text>
        </View>
      );
    }

    if (!item) return <></>;

    return (
      <Gutter style="h-auto">
        <LyricsPreview user={item.user} lyrics={item.lyrics} />
      </Gutter>
    );
  };

  const renderHeader = () => {
    return (
      <View style={tw`mt-10`}>
        <RecommendedProfileContainer />
        <View>
          <Card
            image={imgs.dark_room}
            sideImage
            onPress={() => navigation.navigate('WriteScreen')}
            text="ÉCRIRE"
          />
        </View>
        <Text type="semiBold" style="text-[18px] mx-4 mb-6">
          Top lyrics of the day
        </Text>
        <TopLikedLyricsContainer />
      </View>
    );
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

  const onEndReached = ({distanceFromEnd}: {distanceFromEnd: number}) => {
    if (feed.length === 0 || distanceFromEnd < 0 || feedLoading || preventFetch)
      return;
    setFeedLimit(prev => (prev += 10));
  };

  return (
    <Layout variant="secondary">
      <FlatList
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl()}
        data={feed}
        renderItem={renderItem}
        ListHeaderComponent={renderHeader()}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.3}
        ItemSeparatorComponent={() => <View style={tw`h-10`} />}
        refreshing={refreshing}
        ListFooterComponent={() =>
          feedLoading ? (
            <View style={tw`h-[200px] items-center justify-center`}>
              <Loader />
            </View>
          ) : !feed || feed.length === 0 ? (
            <View style={tw`items-center gap-10`}>
              <Text>Start by adding new people !</Text>
            </View>
          ) : (
            <View style={tw`h-[100px]`} />
          )
        }
      />
    </Layout>
  );
};

export default FeedScreen;
