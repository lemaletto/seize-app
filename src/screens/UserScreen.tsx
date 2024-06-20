import {View, ListRenderItemInfo, Linking} from 'react-native';
import {useEffect, useMemo, useState} from 'react';
import tw from 'twrnc';
import {
  Layout,
  Text,
  Icon,
  Gutter,
  Button,
  Avatar,
  Loader,
} from '../theme/components';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {LyricsPreview} from '../features/feed/components';
import {useToast} from '../context';
import {useLazyQuery} from '@apollo/client';
import {
  GetProfileByUserIdQuery,
  GetProfileByUserIdQueryVariables,
  Lyrics,
} from '../generated';
import {Fallback} from '../shared/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../types';
import {useMe} from '../hooks';
import {GET_PROFILE_BY_USER_ID} from '../features/user';
import {FlatList} from 'react-native-gesture-handler';

const DEFAULT_FETCH_LIMIT = 10;

const ProfileScreen = () => {
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const {display} = useToast();
  const navigation = useNavigation<RootNavigationProp>();

  const {me, loading: getMeLoading} = useMe();

  const [fetchLimit, setFetchLimit] = useState<number>(DEFAULT_FETCH_LIMIT);
  const [preventFetch, setPreventFetch] = useState(false);
  const [lyrics, setLyrics] = useState<Lyrics[]>([]);

  const [
    getProfile,
    {
      data: getProfileData,
      loading: getProfileLoading,
      called: getProfileCalled,
    },
  ] = useLazyQuery<GetProfileByUserIdQuery, GetProfileByUserIdQueryVariables>(
    GET_PROFILE_BY_USER_ID,
    {fetchPolicy: 'no-cache'},
  );

  useEffect(() => {
    (async () => {
      if (me.id) {
        await getProfile({
          variables: {
            limit: fetchLimit,
            userId: me.id,
          },
        });
      }
    })();
  }, [me.id]);

  useEffect(() => {
    if (getProfileData?.getProfileByUserId) {
      const {lyrics} = getProfileData.getProfileByUserId;
      setLyrics(lyrics);
    }
  }, [getProfileData]);

  useEffect(() => {
    (async () => {
      if (fetchLimit > DEFAULT_FETCH_LIMIT && me.id) {
        const res = await getProfile({
          variables: {
            limit: fetchLimit,
            userId: me.id,
          },
        });
        const lyricsData = res?.data?.getProfileByUserId?.lyrics || [];

        const newLyrics = lyricsData.filter(
          (_, index) => index > lyrics.length - 1,
        );

        if (newLyrics.length === 0) {
          setPreventFetch(true);
          return;
        }

        setPreventFetch(false);
        setLyrics(prev => [...prev, ...newLyrics]);
      }
    })();
  }, [fetchLimit]);

  const onEndReached = ({distanceFromEnd}: {distanceFromEnd: number}) => {
    if (
      lyrics.length === 0 ||
      distanceFromEnd < 0 ||
      getProfileLoading ||
      preventFetch
    )
      return;
    setFetchLimit(prev => (prev += 10));
  };

  const amountLike = useMemo<number>(() => {
    return (
      lyrics?.reduce((currentLikeAmount, currentLyricsItem) => {
        return currentLikeAmount + currentLyricsItem.likes.length;
      }, 0) || 0
    );
  }, [lyrics]);

  const renderItem = ({item}: ListRenderItemInfo<Lyrics>) => {
    return <LyricsPreview user={me} lyrics={item} />;
  };

  const renderHeader = () => {
    return (
      <View style={tw`w-full items-center mt-[${topInset}px]`}>
        <View style={tw`flex-1 flex-row justify-end w-full`}>
          <Button
            variant="quiet"
            icon="settings"
            onPress={() => {
              navigation.navigate('SettingsScreen');
            }}
            style="rounded-full w-1/5"
          />
        </View>
        <View style={tw`flex-1 rounded-full overflow-hidden`}>
          <Fallback
            style="rounded-full h-30 w-30"
            loading={getMeLoading}
            children={
              <Avatar
                size={30}
                picture={me.picture}
                artistName={me.artistName}
              />
            }
          />
        </View>
        <View style={tw`flex-1 mt-4 items-center gap-4 flex-1`}>
          <Text type="semiBold" numberOfLines={1} style="mx-4 text-2xl">
            {me.artistName}
          </Text>

          {me.instagram ? (
            <Text
              onPress={() => {
                Linking.openURL(
                  `instagram://user?username=${me.instagram}`,
                ).catch(() => {
                  Linking.openURL(`https://www.instagram.com/${me.instagram}`);
                });
              }}
              type="light"
              style="text-sm text-center text-blue-400">
              @{me.instagram}
            </Text>
          ) : (
            <></>
          )}

          <Text type="extraLight" style="text-sm text-center">
            {me?.bio || 'No bio written yet'}
          </Text>
        </View>
        <View
          style={tw`my-4 w-7/12 border-[1px] border-[#3a3a3a] rounded-lg py-2 px-3 flex-row justify-between`}>
          <View style={tw`flex-row items-center gap-3`}>
            <Icon size={15} name="heartOutline" />
            <Text>{amountLike}</Text>
          </View>
          <View style={tw`flex-row items-center gap-3`}>
            <Icon size={15} name="person" />
            <Text>{me?.followers.length || 0}</Text>
          </View>

          <View style={tw`flex-row items-center gap-3`}>
            <Icon size={15} name="pencil" />
            <Text>{lyrics?.length || 0}</Text>
          </View>
        </View>
      </View>
    );
  };

  console.log(getProfileCalled && lyrics.length === 0);

  return (
    <Layout variant="secondary">
      <Gutter>
        <View style={tw`gap-6 flex-1 mb-[${bottomInset}px]`}>
          <FlatList
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={renderHeader()}
            data={lyrics}
            ItemSeparatorComponent={() => <View style={tw`h-10`} />}
            keyExtractor={({id}, index) => `${id}_${index}`}
            renderItem={renderItem}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.3}
            ListFooterComponent={() =>
              getProfileLoading ? (
                <View style={tw`h-[200px] items-center justify-center`}>
                  <Loader />
                </View>
              ) : getProfileCalled &&
                !getProfileLoading &&
                lyrics.length === 0 ? (
                <View
                  style={tw`items-center h-full items-center justify-center`}>
                  <Text>Start by writing your first masterpiece </Text>
                </View>
              ) : (
                <View style={tw`h-[100px]`} />
              )
            }
          />
        </View>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
