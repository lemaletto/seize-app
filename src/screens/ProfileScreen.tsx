import {View, ListRenderItemInfo} from 'react-native';
import {useMemo} from 'react';
import tw from 'twrnc';
import {Layout, Text, Icon, Gutter, Button, Avatar} from '../theme/components';
import {useLazyQuery, useMutation} from '@apollo/client';
import {useNavigation, useRoute} from '@react-navigation/native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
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
import {RootParamProp} from '../types';
import {useToast} from '../context';
import {useMe} from '../hooks';
import {client} from '../services';
import {PaginationList} from '../common';

const ProfileScreen = () => {
  const route = useRoute<RootParamProp>();
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const navigation = useNavigation();
  const {display} = useToast();

  const {me} = useMe();

  const [getProfile, {data: getProfileData, loading: getProfileLoading}] =
    useLazyQuery<GetProfileByUserIdQuery, GetProfileByUserIdQueryVariables>(
      GET_PROFILE_BY_USER_ID,
      {fetchPolicy: 'no-cache'},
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

  const query = async (limit: number) => {
    return await getProfile({
      variables: {
        limit,
        userId: route.params.data.userId,
      },
    });
  };

  const renderItem = ({item}: ListRenderItemInfo<Lyrics>) => {
    return <LyricsPreview user={user} lyrics={item} />;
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

      await client.refetchQueries({include: 'active'});
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const renderHeader = () => {
    return (
      <View style={tw`w-full items-center mt-[${topInset}px] `}>
        <View style={tw`flex-row justify-between w-full`}>
          <Button
            variant="ghost"
            icon="chevronBack"
            onPress={goBack}
            style="rounded-full w-1/5"
          />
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
          {user?.instagram ? (
            <Text type="extraLight" style="text-sm text-center">
              {user?.instagram}
            </Text>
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
  return (
    <Layout variant="secondary" style="pb-0">
      <Gutter>
        <View>
          <View style={tw`gap-6 mb-[${bottomInset}px]`}>
            <PaginationList
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={renderHeader()}
              data={lyrics}
              keyExtractor={({id}, index) => `${id}_${index}`}
              ItemSeparatorComponent={() => <View style={tw`h-10`} />}
              renderItem={renderItem}
              loading={getProfileLoading}
              query={query}
              arrayEmptyText={'No activity here yet'}
            />
          </View>
        </View>
      </Gutter>
    </Layout>
  );
};

export default ProfileScreen;
