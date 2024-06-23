import {View, ListRenderItemInfo} from 'react-native';
// todo - use FlashList instead
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {LyricsPreview} from '../features/feed/components';
import {Layout, Text, Card, Gutter} from '../theme/components';
import {RootNavigationProp} from '../types';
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
import {imgs} from '../theme/image';
import {PaginationList} from '../shared/components';

const FeedScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();

  const [getFeed, {data: feedData, loading: feedLoading}] = useLazyQuery<
    GetFeedQuery,
    GetFeedQueryVariables
  >(GET_FEED, {fetchPolicy: 'no-cache'});

  const query = async (limit: number) => {
    return await getFeed({
      variables: {
        limit,
      },
    });
  };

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
      <View style={tw`mt-10`}>
        <RecommendedProfileContainer />
        <View style={tw`mb-10`}>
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

  return (
    <Layout variant="secondary">
      <PaginationList
        showsVerticalScrollIndicator={false}
        data={feedData?.getFeed || []}
        renderItem={renderItem}
        keyExtractor={({lyrics}, index) => `${lyrics.id}_${index}`}
        ListHeaderComponent={renderHeader()}
        ItemSeparatorComponent={() => <View style={tw`h-10`} />}
        loading={feedLoading}
        query={query}
        canRefresh
        arrayEmptyText={'Start by adding new people'}
      />
    </Layout>
  );
};

export default FeedScreen;
