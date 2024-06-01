import {useCallback, useEffect, useState} from 'react';
import {View, ListRenderItemInfo, RefreshControl} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {FlatList} from 'react-native-gesture-handler';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {LyricsPreview} from '../features/feed/components';
import {Layout, Text, Card, Gutter} from '../theme/components';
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
  const {bottom} = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState<boolean>(false);

  // limits
  const [feedLimit, setFeedLimit] = useState<number>(10);

  const [feed, setFeed] = useState<GetFeedQuery['getFeed']>([]);

  const [getFeed, {loading: feedLoading}] = useLazyQuery<GetFeedQuery>(
    GET_FEED,
    {fetchPolicy: 'network-only'},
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

  const renderItem = ({item, index}: ListRenderItemInfo<GetFeedResponse>) => {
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
        {index === feed.length - 1 ? <View style={tw`h-[100px]`} /> : <></>}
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
    if (distanceFromEnd < 0 || feedLoading) return;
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
        ItemSeparatorComponent={() => <View style={tw`h-10`} />}
        refreshing={refreshing}
      />
    </Layout>
  );
};

export default FeedScreen;
