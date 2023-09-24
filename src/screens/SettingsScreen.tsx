import React, {useState} from 'react';
import {Gutter, Input, Layout, Text, Button, Avatar} from '../theme/components';
import {
  ScrollView,
  View,
  NativeSyntheticEvent,
  NativeScrollEvent,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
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

const SettingsScreen = () => {
  const {logout} = useAuthContext();
  const navigation = useNavigation<RootNavigationProp>();

  const {me} = useMe();

  const [userData, setUserData] = useState<UpdateUserInput>({
    artistName: me.artistName || '',
    bio: me.bio || '',
    experience: me.experience || 'newbies',
    firstName: me.firstName || '',
    lastName: me.lastName || '',
    picture: me.picture || undefined,
  });
  const [updateUser] = useMutation<
    UpdateUserMutation,
    UpdateUserMutationVariables
  >(UPDATE_USER);

  const [deleteUser] = useMutation<DeleteUserMutation>(DELETE_USER);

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

      const {artistName, bio, firstName, lastName, experience} = updatedUser;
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
          },
        },
      });
      display('success', 'Your updates have been modified');
    } catch (error) {
      display('error', 'An Error Occured', 'please try later');
    }
  };

  const deleteAccount = async () => {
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
      if (imageUrl) {
        updateUserData('picture', imageUrl);
        const url = await uploadImageFromURI(
          imageUrl,
          me.id || Date.now().toString(),
        );
        client.cache.writeQuery<GetMeQuery>({
          query: GET_ME,
          data: {
            getMe: {
              ...me,
              picture: url,
            },
          },
        });
      }
    } catch (error) {
      display(
        'error',
        'Your picture cannot be uploaded...',
        'Please try another one',
      );
    }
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
              <View style={tw`flex-row justify-end mb-4`}>
                <Button
                  variant="ghost"
                  icon="cross"
                  onPress={() => {
                    navigation.goBack();
                  }}
                  style="rounded-full w-1/5"
                />
              </View>
            </View>
            <View style={tw`items-center mb-4`}>
              <TouchableOpacity onPress={updatePP}>
                <Avatar user={me} size={30} />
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
                <Text type="light">{me?.subscribers.length}</Text>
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
                  style="text-sm"
                  value={userData.artistName || ''}
                  onChangeText={t => updateUserData('artistName', t)}
                />
              </View>

              <View style={tw`gap-2`}>
                <Text>Nom</Text>
                <Input
                  style="text-sm"
                  value={userData.lastName}
                  onChangeText={t => updateUserData('lastName', t)}
                />
              </View>
              <View style={tw`gap-2`}>
                <Text>Prénom</Text>
                <Input
                  style="text-sm"
                  value={userData.firstName}
                  onChangeText={t => updateUserData('firstName', t)}
                />
              </View>

              <View style={tw`gap-2`}>
                <Text>Bio</Text>
                <Input
                  multiline
                  style="h-32 text-sm"
                  maxLength={100}
                  value={userData.bio}
                  onChangeText={t => updateUserData('bio', t)}
                />
              </View>

              <View style={tw`gap-2`}>
                <Text>Experience</Text>
                <Picker
                  itemStyle={{
                    color: 'white',
                    height: 100,
                    fontSize: 16,
                  }}
                  selectedValue={userData.experience}
                  onValueChange={value => updateUserData('experience', value)}>
                  <Picker.Item label="newbies" value="newbies" />
                  <Picker.Item label="amateur" value="amateur" />
                  <Picker.Item label="experimented" value="experimented" />
                </Picker>
              </View>
              <Button
                variant="primary"
                onPress={save}
                icon="check"
                text="Save"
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
