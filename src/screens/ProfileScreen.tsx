import {View, ScrollView} from 'react-native';
import {useEffect, useMemo} from 'react';
import tw from 'twrnc';
import {
  Layout,
  Text,
  Icon,
  Gutter,
  Button,
  Skeleton,
  Avatar,
} from '../theme/components';
import {useMutation, useQuery} from '@apollo/client';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {LyricsPreview} from '../features/feed/components';
import {GET_ALL_LYRICS_BY_USERID} from '../features/lyrics';
import {
  GetAllLyricsByUserIdQuery,
  GetAllLyricsByUserIdQueryVariables,
  GetUserByIdQuery,
  GetUserByIdQueryVariables,
  Lyrics,
  SubscribeMutation,
  SubscribeMutationVariables,
} from '../generated';
import {GET_USER_BY_ID, SUBSCRIBE} from '../features/user';
import {RootParamProp} from '../types';
import {useToast} from '../context';
import {Fallback} from '../shared/components';
import {useMe} from '../hooks';

const ProfileScreen = () => {
  const route = useRoute<RootParamProp>();
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const navigation = useNavigation();
  const {display} = useToast();

  const {me} = useMe();

  const {
    data: getUserByIdData,
    loading: getUserByIdLoading,
    error: getUserByIdError,
  } = useQuery<GetUserByIdQuery, GetUserByIdQueryVariables>(GET_USER_BY_ID, {
    variables: {
      userId: route.params.data.userId,
    },
  });

  const [subscribe, {loading: subscribeLoading}] = useMutation<
    SubscribeMutation,
    SubscribeMutationVariables
  >(SUBSCRIBE);

  const user = useMemo(() => {
    return getUserByIdData?.getUserById;
  }, [getUserByIdData?.getUserById]);

  const {
    data: getLyricsByUserIdData,
    loading: getLyricsByUserIdLoading,
    error: getLyricsByUserIdError,
  } = useQuery<GetAllLyricsByUserIdQuery, GetAllLyricsByUserIdQueryVariables>(
    GET_ALL_LYRICS_BY_USERID,
    {
      variables: {
        userId: user?.id || '',
      },
    },
  );

  const lyrics = useMemo<Lyrics[]>(() => {
    return getLyricsByUserIdData?.getAllLyricsByUserId as Lyrics[];
  }, [getLyricsByUserIdData?.getAllLyricsByUserId]);

  const amountLike = useMemo<number>(() => {
    return (
      lyrics?.reduce((curr, prev) => {
        return curr + prev.likes.length;
      }, 0) || 0
    );
  }, [lyrics]);

  useEffect(() => {
    if (getUserByIdError || getLyricsByUserIdError) {
      display('error', 'An Error Occured', 'Please try later');
    }
  }, [getUserByIdError, getLyricsByUserIdError]);

  const renderLyrics = () => {
    if (getLyricsByUserIdLoading) {
      return [1, 2, 3, 4].map(item => (
        <Skeleton height={200} width="100%" key={item} />
      ));
    }

    if (!lyrics || lyrics.length === 0) {
      return (
        <View style={tw`items-center h-full gap-10`}>
          <Text>No activity here yet </Text>
        </View>
      );
    }

    return lyrics.map((lyricsItem, index) =>
      user ? (
        <LyricsPreview user={user} lyrics={lyricsItem} key={index} />
      ) : (
        <></>
      ),
    );
  };

  const goBack = () => {
    navigation.goBack();
  };

  const handleSubscribe = async () => {
    try {
      await subscribe({
        variables: {
          userId: user?.id || '',
        },
      });
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  return (
    <Layout variant="secondary" style="pb-0">
      <Gutter>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            {/* Header */}
            <View style={tw`w-full items-center mt-[${topInset}px] `}>
              <View style={tw`flex-row justify-between w-full`}>
                <Button
                  variant="ghost"
                  icon="chevronBack"
                  onPress={goBack}
                  style="rounded-full w-1/5"
                />
              </View>
              <Avatar size={30} user={user} />
              <View style={tw`gap-2 flex-1 mt-4 items-center`}>
                <Fallback
                  loading={getUserByIdLoading}
                  children={
                    <Text type="semiBold" style="text-2xl">
                      {user?.artistName}
                    </Text>
                  }
                />
                <Fallback
                  loading={getUserByIdLoading}
                  children={
                    <Text type="extraLight" style="text-sm text-center">
                      {user?.bio || 'No bio written yet'}
                    </Text>
                  }
                />
              </View>

              <View style={tw`my-4`}>
                <Button
                  variant={
                    user?.subscribers.includes(me.id || '')
                      ? 'quiet'
                      : 'outlined'
                  }
                  loading={subscribeLoading}
                  iconSize={13}
                  icon={
                    user?.subscribers.includes(me.id || '')
                      ? 'removePerson'
                      : 'addPerson'
                  }
                  text={
                    user?.subscribers.includes(me.id || '')
                      ? 'Se désabonner'
                      : "S'abonner"
                  }
                  onPress={handleSubscribe}
                  style="rounded-lg w-5/12"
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
                  <Text>{user?.subscribers.length || 0}</Text>
                </View>

                <View style={tw`flex-row items-center gap-3`}>
                  <Icon size={15} name="pencil" />
                  <Text>{lyrics?.length || 0}</Text>
                </View>
              </View>
            </View>
            {/* Body */}
            <View style={tw`gap-6 mb-[${bottomInset}px]`}>
              {renderLyrics()}
            </View>
          </View>
        </ScrollView>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
