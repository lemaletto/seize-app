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
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {LyricsPreview} from '../features/feed/components';
import {useToast} from '../context';
import {useQuery} from '@apollo/client';
import {GET_ALL_LYRICS_BY_USERID} from '../features/lyrics';
import {
  GetAllLyricsByUserIdQuery,
  GetAllLyricsByUserIdQueryVariables,
  Lyrics,
} from '../generated';
import {Fallback} from '../shared/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../types';
import {useMe} from '../hooks';

// todo - transform this to flatlist
const ProfileScreen = () => {
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const {display} = useToast();
  const navigation = useNavigation<RootNavigationProp>();

  const {me, loading: getMeLoading} = useMe();

  const {
    data: lyricsData,
    loading: lyricsLoading,
    error: lyricsError,
  } = useQuery<GetAllLyricsByUserIdQuery, GetAllLyricsByUserIdQueryVariables>(
    GET_ALL_LYRICS_BY_USERID,
    {
      variables: {
        userId: me?.id || '',
      },
    },
  );

  const lyrics = useMemo<Lyrics[]>(() => {
    return lyricsData?.getAllLyricsByUserId as Lyrics[];
  }, [lyricsData?.getAllLyricsByUserId]);

  const renderLyrics = () => {
    if (lyricsLoading) {
      return [1, 2, 3, 4].map(item => (
        <Skeleton height={200} width="100%" key={item} />
      ));
    }

    if (!lyrics || lyrics.length === 0) {
      return (
        <View style={tw`items-center h-full gap-10`}>
          <Text>You haven't written any lyrics yet ! </Text>
          <Button
            variant="gradientPrimary"
            style="w-6/12"
            text="Start writing"
            onPress={() => {
              navigation.navigate('WriteScreen');
            }}
          />
        </View>
      );
    }

    return lyrics.map((lyricsItem, index) =>
      me ? <LyricsPreview user={me} lyrics={lyricsItem} key={index} /> : <></>,
    );
  };

  useEffect(() => {
    if (lyricsError) {
      display('error', 'An Error Occured', 'Please contact the client service');
    }
  }, [lyricsError]);

  const amountLike = useMemo<number>(() => {
    return (
      lyrics?.reduce((currentLikeAmount, currentLyricsItem) => {
        return currentLikeAmount + currentLyricsItem.likes.length;
      }, 0) || 0
    );
  }, [lyrics]);

  return (
    <Layout variant="secondary">
      <Gutter>
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={tw`mb-[${bottomInset + 50}]`}>
          <View>
            {/* Header */}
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
                  children={<Avatar size={30} user={me} />}
                />
              </View>
              <View style={tw`flex-1 mt-4 items-center gap-4 flex-1`}>
                <Fallback
                  loading={getMeLoading}
                  children={
                    <Text
                      type="semiBold"
                      numberOfLines={1}
                      style="mx-4 text-2xl">
                      {me.artistName}
                    </Text>
                  }
                />
                <Fallback
                  loading={getMeLoading}
                  children={
                    <Text type="extraLight" style="text-sm text-center">
                      {me?.bio || 'No bio written yet'}
                    </Text>
                  }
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
                  <Text>{me?.subscribers.length || 0}</Text>
                </View>

                <View style={tw`flex-row items-center gap-3`}>
                  <Icon size={15} name="pencil" />
                  <Text>{lyrics?.length || 0}</Text>
                </View>
              </View>
            </View>
            {/* Body */}
            <View style={tw`gap-6 flex-1`}>{renderLyrics()}</View>
          </View>
        </ScrollView>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
