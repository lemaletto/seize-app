import {View, Image, Dimensions, ScrollView} from 'react-native';
import tw from 'twrnc';
import {Skeleton, Text} from '../theme/components';
import {LyricsHeader, LyricsText} from '../features/lyrics/components';
import {useNavigation, useRoute} from '@react-navigation/native';
import {RootNavigationProp, RootParamProp} from '../types';
import {useLazyQuery, useMutation} from '@apollo/client';
import {GET_LYRICS_BY_ID, INCREASE_VIEW_COUNT} from '../features/lyrics';
import {
  GetLyricsQuery,
  GetLyricsQueryVariables,
  GetUserByLyricsIdQuery,
  GetUserByLyricsIdQueryVariables,
  IncreaseViewCountMutation,
  IncreaseViewCountMutationVariables,
  Lyrics,
} from '../generated';
import {useEffect, useMemo} from 'react';
import {useToast} from '../context';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {GET_USER_BY_LYRICS_ID} from '../features/user';

const LyricsScreen = () => {
  const {top: topInset} = useSafeAreaInsets();
  const route = useRoute<RootParamProp>();

  const lyricsId = useMemo<string | undefined>(() => {
    return route.params?.data.lyricsId;
  }, [route.params?.data.lyricsId]);

  const navigation = useNavigation<RootNavigationProp>();

  const {display} = useToast();

  const [increaseViewCount] = useMutation<
    IncreaseViewCountMutation,
    IncreaseViewCountMutationVariables
  >(INCREASE_VIEW_COUNT);

  const [
    getLyricsById,
    {data: getLyricsByIdData, loading: getLyricsByIdLoading},
  ] = useLazyQuery<GetLyricsQuery, GetLyricsQueryVariables>(GET_LYRICS_BY_ID);

  const [
    getUserByLyricsId,
    {data: getUserByLyricsIdData, error: getUserByLyricsIdError},
  ] = useLazyQuery<GetUserByLyricsIdQuery, GetUserByLyricsIdQueryVariables>(
    GET_USER_BY_LYRICS_ID,
  );

  const user = useMemo(() => {
    return getUserByLyricsIdData?.getUserByLyricsId;
  }, [getUserByLyricsIdData?.getUserByLyricsId]);

  const lyrics = useMemo<Lyrics>(() => {
    return getLyricsByIdData?.getLyrics as Lyrics;
  }, [getLyricsByIdData?.getLyrics]);

  const goBack = () => {
    const canGoBack = navigation.canGoBack();
    if (!canGoBack) {
      navigation.navigate('HomeScreen');
      return;
    }
    navigation.goBack();
  };

  useEffect(() => {
    (async () => {
      try {
        if (lyricsId) {
          increaseViewCount({variables: {lyricsId}});
          await getLyricsById({variables: {lyricsId}});
          await getUserByLyricsId({variables: {lyricsId}});
        }
      } catch (error) {
        display('error', 'Error getting the lyrics', 'Please try later');
      }
    })();
  }, []);

  useEffect(() => {
    if (getUserByLyricsIdError) {
      display('error', 'An error occured', 'please try later');
      goBack();
    }
  }, [getUserByLyricsIdError]);

  const renderText = () => {
    if (getLyricsByIdLoading) {
      return (
        <View style={tw`w-full gap-3`}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(item => {
            const random = Math.floor((Math.random() + 1) * 50);
            return <Skeleton width={`${random}%`} height={40} key={item} />;
          })}
        </View>
      );
    }

    if (lyrics) {
      return <LyricsText lyrics={lyrics} />;
    }
    return <></>;
  };

  const handleLike = () => {};

  return (
    <View>
      <Image
        source={{uri: lyrics?.picture}}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0 opacity-90`}
      />
      <ScrollView horizontal={false} style={tw`h-full`}>
        <View style={tw`w-11/12 mx-auto  mt-[${topInset}px]`}>
          <LyricsHeader
            onBackPress={goBack}
            onLikePress={handleLike}
            likeCount={lyrics?.likes.length || 0}
          />
          <View style={tw`w-8/12 mx-auto mb-5`}>
            <Text type="semiBold" style="text-2xl text-center">
              {user?.artistName}
            </Text>
            <View style={tw`w-3/12 mx-auto my-4 h-[1px] bg-[#6e6e6e]`} />
            <Text type="thin" style="text-xl text-center">
              {lyrics?.title}
            </Text>
          </View>
          {renderText()}
        </View>
      </ScrollView>
    </View>
  );
};

export default LyricsScreen;
