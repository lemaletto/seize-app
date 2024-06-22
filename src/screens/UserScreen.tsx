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
import {OperationVariables, QueryResult, useLazyQuery} from '@apollo/client';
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
import {PaginationList} from '../common';

const ProfileScreen = () => {
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const navigation = useNavigation<RootNavigationProp>();

  const {me, loading: getMeLoading} = useMe();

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

  const query = async (limit: number) => {
    return await getProfile({
      variables: {
        limit: limit,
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
            <Text>
              {getProfileData?.getProfileByUserId?.lyrics?.length || 0}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <Layout variant="secondary">
      <Gutter>
        <View style={tw`gap-6 flex-1 mb-[${bottomInset}px]`}>
          <PaginationList
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={renderHeader()}
            data={getProfileData?.getProfileByUserId?.lyrics}
            ItemSeparatorComponent={() => <View style={tw`h-10`} />}
            keyExtractor={({id}, index) => `${id}_${index}`}
            renderItem={renderItem}
            loading={getProfileLoading}
            query={query}
            arrayEmptyText={'Start by writing your first masterpiece'}
          />
        </View>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
