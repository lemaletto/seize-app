import {View, ListRenderItemInfo, Linking, Pressable} from 'react-native';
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
import {useLazyQuery, useMutation} from '@apollo/client';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';
import {LyricsPreview} from '../features/feed/components';
import {GET_PROFILE_BY_USER_ID} from '../features/user';
import {
  GetProfileByUserIdQuery,
  GetProfileByUserIdQueryVariables,
  Lyrics,
  SubscribeMutation,
  SubscribeMutationVariables,
} from '../generated';
import {SUBSCRIBE} from '../features/user';
import {RootNavigationProp, RootStackParamList} from '../navigation';
import {useToast} from '../context';
import {useMe} from '../hooks';
import {client} from '../services';

const ProfileScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const route = useRoute<RouteProp<RootStackParamList, 'ProfileScreen'>>();
  const {display} = useToast();
  const [preventFetch, setPreventFetch] = useState(false);

  const {me} = useMe();

  const [
    getProfile,
    {data: getProfileData, loading: getProfileLoading, fetchMore},
  ] = useLazyQuery<GetProfileByUserIdQuery, GetProfileByUserIdQueryVariables>(
    GET_PROFILE_BY_USER_ID,
    {fetchPolicy: 'cache-and-network'},
  );

  const [subscribe, {loading: subscribeLoading}] = useMutation<
    SubscribeMutation,
    SubscribeMutationVariables
  >(SUBSCRIBE);

  const lyrics = useMemo(
    () => getProfileData?.getProfileByUserId?.lyrics,
    [getProfileData?.getProfileByUserId?.lyrics],
  );
  const user = useMemo(
    () => getProfileData?.getProfileByUserId?.user,
    [getProfileData?.getProfileByUserId?.user],
  );

  const amountLike = useMemo<number>(() => {
    return (
      lyrics?.reduce((curr, prev) => {
        return curr + prev.likes.length;
      }, 0) || 0
    );
  }, [lyrics]);

  const query = async (offset: number) => {
    return await getProfile({
      variables: {
        offset,
        userId: route.params?.data.userId,
      },
    });
  };

  const goBack = () => {
    navigation.goBack();
  };

  const renderItem = ({item}: ListRenderItemInfo<Lyrics>) => {
    return <LyricsPreview user={user} lyrics={item} />;
  };

  const handleSubscribe = async () => {
    try {
      await subscribe({
        variables: {
          userId: user?.id || '',
        },
      });

      await client.refetchQueries({include: 'active'});
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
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
      <View style={tw`w-full items-center `}>
        <View className="w-full flex-row">
          <Pressable onPress={goBack}>
            <Icon name="chevronBack" color="#fff" />
          </Pressable>
        </View>
        {user && (
          <Avatar
            size={30}
            picture={user.picture}
            artistName={user.artistName}
          />
        )}
        <View style={tw`gap-2 flex-1 mt-4 items-center`}>
          <Text type="semiBold" style="text-2xl">
            {user?.artistName}
          </Text>
          {user?.tiktok || user?.instagram || user?.twitter ? (
            <View className="flex-row w-4/12">
              {user?.tiktok ? (
                <Button
                  onPress={() => {
                    Linking.openURL(
                      `tiktok://user?username=${user.tiktok}`,
                    ).catch(() => {
                      Linking.openURL(`https://www.tiktok.com/@${user.tiktok}`);
                    });
                  }}
                  icon="tiktok"
                  variant="ghost"
                />
              ) : (
                <></>
              )}
              {user?.twitter ? (
                <Button
                  onPress={() => {
                    Linking.openURL(
                      `twitter://user?screen_name=${user.twitter}`,
                    ).catch(() => {
                      Linking.openURL(
                        `https://www.twitter.com/${user.twitter}`,
                      );
                    });
                  }}
                  icon="x_twitter"
                  variant="ghost"
                />
              ) : (
                <></>
              )}
              {user?.instagram ? (
                <Button
                  onPress={() => {
                    Linking.openURL(
                      `instagram://user?username=${user.instagram}`,
                    ).catch(() => {
                      Linking.openURL(
                        `https://www.instagram.com/${user.instagram}`,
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
            {user?.bio || 'No bio written yet'}
          </Text>
        </View>

        <View style={tw`my-4`}>
          <Button
            variant={
              user?.followers.includes(me.id || '') ? 'quiet' : 'outlined'
            }
            loading={subscribeLoading}
            iconSize={13}
            icon={
              user?.followers.includes(me.id || '')
                ? 'removePerson'
                : 'addPerson'
            }
            text={
              user?.followers.includes(me.id || '')
                ? 'Se désabonner'
                : "S'abonner"
            }
            onPress={handleSubscribe}
          />
        </View>
        <View
          style={tw`my-4 w-7/12 border-[1px] border-[#3a3a3a] rounded-lg py-2 px-3 flex-row justify-between`}>
          <View style={tw`flex-row items-center gap-3`}>
            <Icon size={15} name="heartOutline" />
            <Text>{amountLike}</Text>
          </View>
          <View style={tw`flex-row items-center gap-3`}>
            <Icon size={15} name="person" />
            <Text>{user?.followers.length || 0}</Text>
          </View>

          <View style={tw`flex-row items-center gap-3`}>
            <Icon size={15} name="pencil" />
            <Text>{lyrics?.length || 0}</Text>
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
            user: prev.getProfileByUserId?.user,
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
        <View className="mt-10">
          <View style={tw`gap-6`}>
            <FlatList
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={renderHeader()}
              data={lyrics}
              keyExtractor={({id}, index) => `${id}_${index}`}
              ItemSeparatorComponent={() => <View style={tw`h-10`} />}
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
                    <Text>No activity here</Text>
                  </View>
                ) : (
                  <View style={tw`h-[200px] items-center justify-center`} />
                )
              }
            />
          </View>
        </View>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
