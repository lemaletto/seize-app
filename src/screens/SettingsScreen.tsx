import React, {useEffect, useState} from 'react';
import {Image} from 'react-native-compressor';
import {
  Gutter,
  Input,
  Layout,
  Text,
  Button,
  Avatar,
  Skeleton,
} from '../theme/components';
import {
  ScrollView,
  View,
  NativeSyntheticEvent,
  NativeScrollEvent,
  SafeAreaView,
  Alert,
} from 'react-native';
import {TouchableOpacity} from 'react-native-gesture-handler';
import tw from 'twrnc';
import {useNavigation} from '@react-navigation/native';
import {Picker} from '@react-native-picker/picker';
import {useAuthContext, useToast} from '../context';
import {RootNavigationProp} from '../types';
import {
  DeleteUserMutation,
  GetMeQuery,
  UpdateUserInput,
  UpdateUserMutation,
  UpdateUserMutationVariables,
} from '../generated';
import {useMutation} from '@apollo/client';
import {DELETE_USER, GET_ME, UPDATE_USER} from '../features/user';
import {client} from '../services';
import {useMe} from '../hooks';
import {getImageFromGallery} from '../features/write';
import {uploadImageFromURI} from '../lib';
import {IS_IOS} from '../config/constants';

const SettingsScreen = () => {
  const {logout} = useAuthContext();
  const navigation = useNavigation<RootNavigationProp>();

  const {me} = useMe();
  const [canSavePicture, setCanSavePicture] = useState(false);

  const [userData, setUserData] = useState<UpdateUserInput>({
    artistName: me.artistName || '',
    bio: me.bio || '',
    experience: me.experience || 'newbies',
    firstName: me.firstName || '',
    lastName: me.lastName || '',
    picture: me.picture || undefined,
    instagram: me.instagram,
  });
  const [updateUser] = useMutation<
    UpdateUserMutation,
    UpdateUserMutationVariables
  >(UPDATE_USER);

  const [deleteUser] = useMutation<DeleteUserMutation>(DELETE_USER);
  const [updatePhotoLoading, setUpdatePhotoLoading] = useState(false);
  const {display} = useToast();

  const save = async () => {
    try {
      const {data} = await updateUser({
        variables: {
          args: {
            ...userData,
          },
        },
      });

      const updatedUser = data?.updateUser;
      if (!updatedUser) {
        throw new Error();
      }

      const {artistName, bio, firstName, lastName, experience, picture} =
        updatedUser;
      const user = client.readQuery<GetMeQuery>({query: GET_ME});

      client.writeQuery({
        query: GET_ME,
        data: {
          getMe: {
            ...user?.getMe,
            artistName,
            bio,
            firstName,
            lastName,
            experience,
            picture,
          },
        },
      });
      display('success', 'Your updates have been modified');
    } catch (error) {
      display('error', 'An Error Occured', 'please try later');
    }
  };

  const deleteAccount = async () => {
    Alert.alert('Are you sure ?', undefined, [
      {style: 'default', onPress: confirmDeleteAccount, text: 'Yes'},
      {text: 'No', style: 'cancel'},
    ]);
  };

  const confirmDeleteAccount = async () => {
    try {
      const {data} = await deleteUser();
      if (data?.deleteUser) {
        display('success', 'Account deleted successfully');
        await logout();
      }
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const onScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (event.nativeEvent.contentOffset.y < -150 && navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const updateUserData = (key: keyof UpdateUserInput, value: string) => {
    setUserData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const updatePP = async () => {
    try {
      const imageUrl = await getImageFromGallery();
      if (!imageUrl) {
        return;
      }
      setUpdatePhotoLoading(true);
      const compressedImage = await Image.compress(imageUrl);

      const url = await uploadImageFromURI(compressedImage, me.id);

      updateUserData(
        'picture',
        `${url}?random=${Math.random().toString(36).substring(7)}`,
      );
      setCanSavePicture(true);
    } catch (error) {
      display(
        'error',
        'Your picture cannot be uploaded...',
        'Please try another one',
      );
    } finally {
      setUpdatePhotoLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      if (userData.picture && canSavePicture) {
        setCanSavePicture(false);
        await save();
      }
    })();
  }, [userData.picture, canSavePicture]);

  const goToChangePassword = () => {
    navigation.navigate('ManagePassword');
  };

  return (
    <Layout variant="secondary">
      <Gutter>
        <SafeAreaView>
          <ScrollView
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={onScroll}>
            <View style={tw`w-full`}>
              <View style={tw`flex-row justify-end my-4`}>
                <Button
                  style="px-4"
                  variant="ghost"
                  icon="cross"
                  onPress={() => {
                    navigation.goBack();
                  }}
                />
              </View>
            </View>
            <View style={tw`items-center mb-4`}>
              <TouchableOpacity onPress={updatePP}>
                {updatePhotoLoading ? (
                  <View className="h-28 w-28 overflow-hidden rounded-full">
                    <Skeleton />
                  </View>
                ) : (
                  <Avatar
                    picture={me.picture}
                    artistName={me.artistName}
                    size={30}
                  />
                )}
              </TouchableOpacity>
            </View>
            <View style={tw`gap-4`}>
              <Text type="semiBold" style="text-xl">
                Votre compte
              </Text>
              <View style={tw`gap-2 flex-row items-center`}>
                <Text>Compteur de vue :</Text>
                <Text type="light">{me?.viewCount}</Text>
              </View>
              {/* // todo - percentage ratio de like / dislike */}
              <View style={tw`gap-2 flex-row items-center`}>
                <Text>Nombre de subs :</Text>
                <Text type="light">{me?.followers.length}</Text>
              </View>
              <View style={tw`gap-2 flex-row items-center`}>
                <Text>Nombre de points :</Text>
                <Text type="light">{me?.points}</Text>
              </View>

              <Text type="semiBold" style="text-xl mt-4">
                Modifier vos informations
              </Text>

              <View style={tw`gap-2`}>
                <Text>Votre nom d'artiste</Text>
                <Input
                  disabled
                  className="text-sm"
                  value={userData.artistName || ''}
                  onChangeText={t => updateUserData('artistName', t)}
                />
              </View>

              <View style={tw`gap-2`}>
                <Text>Nom</Text>
                <Input
                  className="text-sm"
                  value={userData.lastName}
                  onChangeText={t => updateUserData('lastName', t)}
                />
              </View>
              <View style={tw`gap-2`}>
                <Text>Prénom</Text>
                <Input
                  className="text-sm"
                  value={userData.firstName}
                  onChangeText={t => updateUserData('firstName', t)}
                />
              </View>
              <View style={tw`gap-2`}>
                <Text>Instagram</Text>
                <Input
                  className="text-sm text-blue-400"
                  value={userData.instagram}
                  onChangeText={t => updateUserData('instagram', t)}
                />
              </View>
              <View style={tw`gap-2`}>
                <Text>Twitter</Text>
                <Input
                  className="text-sm text-blue-400"
                  value={userData.twitter}
                  onChangeText={t => updateUserData('twitter', t)}
                />
              </View>
              <View style={tw`gap-2`}>
                <Text>Tik Tok</Text>
                <Input
                  className="text-sm text-blue-400"
                  value={userData.tiktok}
                  onChangeText={t => updateUserData('tiktok', t)}
                />
              </View>

              <View style={tw`gap-2`}>
                <Text>Bio</Text>
                <Input
                  multiline
                  className="h-32 text-sm"
                  maxLength={100}
                  value={userData.bio}
                  onChangeText={t => updateUserData('bio', t)}
                />
              </View>

              {IS_IOS ? (
                <View style={tw`gap-2`}>
                  <Text>Experience</Text>
                  <View style={tw`h-32`}>
                    <Picker
                      itemStyle={{
                        color: 'white',
                        height: '100%',
                        fontSize: 16,
                      }}
                      selectedValue={userData.experience}
                      onValueChange={value =>
                        updateUserData('experience', value)
                      }>
                      <Picker.Item label="newbies" value="newbies" />
                      <Picker.Item label="amateur" value="amateur" />
                      <Picker.Item label="experimented" value="experimented" />
                    </Picker>
                  </View>
                </View>
              ) : (
                <></>
              )}

              <Button
                variant="primary"
                onPress={save}
                icon="check"
                text="Save"
              />
              <Button
                variant="quiet"
                onPress={goToChangePassword}
                icon="password"
                text="Change my password"
              />
              <Button
                variant="quiet"
                onPress={logout}
                icon="logout"
                text="Ciao"
              />
              <Button
                variant="danger"
                onPress={deleteAccount}
                text="Delete my account"
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Gutter>
    </Layout>
  );
};

export default SettingsScreen;
