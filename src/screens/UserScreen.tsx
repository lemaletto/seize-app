import {View, ListRenderItemInfo, Linking, SafeAreaView} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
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
import {useLazyQuery} from '@apollo/client';
import {
  GetMyProfileQuery,
  GetMyProfileQueryVariables,
  GetProfileByUserIdQuery,
  GetProfileByUserIdQueryVariables,
  Lyrics,
} from '../generated';
import {Fallback} from '../shared/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../types';
import {useMe} from '../hooks';
import {GET_PROFILE_BY_USER_ID} from '../features/user';

const ProfileScreen = () => {
  const {top: topInset} = useSafeAreaInsets();
  const navigation = useNavigation<RootNavigationProp>();
  const [preventFetch, setPreventFetch] = useState(false);

  const {me, loading: getMeLoading} = useMe();

  const [
    getProfile,
    {data: getProfileData, loading: getProfileLoading, fetchMore},
  ] = useLazyQuery<GetMyProfileQuery, GetMyProfileQueryVariables>(
    GET_PROFILE_BY_USER_ID,
    {fetchPolicy: 'cache-and-network'},
  );

  const query = async (offset: number) => {
    return await getProfile({
      variables: {
        offset,
        userId: me.id || '',
      },
    });
  };

  const amountLike = useMemo<number>(() => {
    return (
      getProfileData?.getProfileByUserId?.lyrics?.reduce(
        (currentLikeAmount, currentLyricsItem) => {
          return currentLikeAmount + currentLyricsItem.likes.length;
        },
        0,
      ) || 0
    );
  }, [getProfileData?.getProfileByUserId?.lyrics]);

  const renderItem = ({item}: ListRenderItemInfo<Lyrics>) => {
    return <LyricsPreview user={me} lyrics={item} />;
  };

  useEffect(() => {
    (async () => {
      const res = await query(0);

      if (
        res.data?.getProfileByUserId &&
        res.data?.getProfileByUserId.lyrics.length < 5
      ) {
        setPreventFetch(true);
      }
    })();
  }, []);

  const renderHeader = () => {
    return (
      <View style={tw`w-full items-center`}>
        <View style={tw`flex-1 flex-row justify-end w-full`}>
          <Button
            variant="quiet"
            icon="settings"
            onPress={() => {
              navigation.navigate('SettingsScreen');
            }}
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

          {me.tiktok || me.instagram || me.twitter ? (
            <View className="flex-row w-4/12 ">
              {me.tiktok ? (
                <Button
                  onPress={() => {
                    Linking.openURL(
                      `tiktok://user?username=${me.tiktok}`,
                    ).catch(() => {
                      Linking.openURL(`https://www.tiktok.com/@${me.tiktok}`);
                    });
                  }}
                  icon="tiktok"
                  style=""
                  variant="ghost"
                />
              ) : (
                <></>
              )}
              {me.twitter ? (
                <Button
                  onPress={() => {
                    Linking.openURL(
                      `twitter://user?screen_name=${me.twitter}`,
                    ).catch(() => {
                      Linking.openURL(`https://www.twitter.com/${me.twitter}`);
                    });
                  }}
                  icon="x_twitter"
                  variant="ghost"
                />
              ) : (
                <></>
              )}
              {me.instagram ? (
                <Button
                  onPress={() => {
                    Linking.openURL(
                      `instagram://user?username=${me.instagram}`,
                    ).catch(() => {
                      Linking.openURL(
                        `https://www.instagram.com/${me.instagram}`,
                      );
                    });
                  }}
                  icon="instagram"
                  variant="ghost"
                />
              ) : (
                <></>
              )}
            </View>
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
            <Text>
              {getProfileData?.getProfileByUserId?.lyrics?.length || 0}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const more = () => {
    if (!getProfileData?.getProfileByUserId || preventFetch) {
      return;
    }

    fetchMore<GetProfileByUserIdQuery, GetProfileByUserIdQueryVariables>({
      variables: {
        offset: getProfileData.getProfileByUserId.lyrics.length || 0,
      },
      updateQuery: (prev, {fetchMoreResult}) => {
        if (!fetchMoreResult) {
          setPreventFetch(true);
          return prev;
        }

        if (
          fetchMoreResult.getProfileByUserId &&
          fetchMoreResult.getProfileByUserId?.lyrics.length < 5
        ) {
          setPreventFetch(true);
        }
        return Object.assign({}, prev, {
          getProfileByUserId: {
            user: me,
            lyrics: [
              ...(prev.getProfileByUserId
                ? prev.getProfileByUserId?.lyrics
                : []),
              ...(fetchMoreResult.getProfileByUserId
                ? fetchMoreResult.getProfileByUserId?.lyrics
                : []),
            ],
          },
        });
      },
    });
  };

  const onEndReached = ({distanceFromEnd}: {distanceFromEnd: number}) => {
    if (
      getProfileData?.getProfileByUserId?.lyrics?.length === 0 ||
      distanceFromEnd < 0 ||
      getProfileLoading ||
      preventFetch
    ) {
      return;
    }
    more();
  };

  return (
    <Layout variant="secondary">
      <Gutter>
        <View style={{gap: 24, marginTop: 0}} className="gap-6 flex-1">
          <FlatList
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={renderHeader()}
            data={getProfileData?.getProfileByUserId?.lyrics}
            ItemSeparatorComponent={() => <View style={tw`h-10`} />}
            keyExtractor={({id}, index) => `${id}_${index}`}
            renderItem={renderItem}
            onEndReachedThreshold={0.3}
            onEndReached={onEndReached}
            ListFooterComponent={() =>
              getProfileLoading ? (
                <View style={tw`h-[200px] items-center justify-center`}>
                  <Loader />
                </View>
              ) : getProfileData?.getProfileByUserId?.lyrics?.length === 0 ? (
                <View style={tw`h-[200px] items-center justify-center`}>
                  <Text>Start by writing your first masterpiece</Text>
                </View>
              ) : (
                <View style={tw`h-[200px] items-center justify-center`} />
              )
            }
          />
        </View>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
