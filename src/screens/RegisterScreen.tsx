import {View, Platform} from 'react-native';
import {Input, Button, Text, Layout, HideKeyboard} from '../theme/components';
// import * as Location from 'expo-location';
import tw from 'twrnc';
import {RootNavigationProp} from '../types';
import {COLORFUL_IMG} from '../theme/constant';
import {useNavigation} from '@react-navigation/native';
import {useEffect, useState} from 'react';
import {
  GetMeQuery,
  GetMeQueryVariables,
  MutationSignUpArgs,
  SignUpMutation,
  SignUpMutationVariables,
} from '../generated';
import {useLazyQuery, useMutation} from '@apollo/client';
import {GET_ME, SIGN_UP, getSystemLocale} from '../features/user';
import {useToast} from '../context';
import {storeData} from '../services';

const RegisterScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [credential, setCredential] = useState<
    MutationSignUpArgs['signUpInput']
  >({
    email: '',
    password: '',
    artistName: '',
    location: '',
  });
  const {display} = useToast();

  const [getMe] = useLazyQuery<GetMeQuery, GetMeQueryVariables>(GET_ME);

  const [signUp, {loading}] = useMutation<
    SignUpMutation,
    SignUpMutationVariables
  >(SIGN_UP);

  const handleSignUp = async () => {
    const {email, artistName, password, location} = credential;
    try {
      const {data} = await signUp({
        variables: {
          signUpInput: {
            artistName,
            email,
            password,
            location,
            platform: Platform.OS,
            locale: getSystemLocale(),
          },
        },
      });

      const token = data?.signUp?.token;
      if (!token) {
        return display(
          'error',
          'Authentication Error',
          'Cannot create an account',
        );
      }
      await storeData('token', token);
      await getMe();

      return navigation.navigate('GetStartedScreen');
    } catch (error) {
      display('error', 'An Error Occured', 'please try later');
      throw error;
    }
  };

  const redirect = () => {
    navigation.navigate('LoginScreen');
  };

  const changeText = (
    name: keyof MutationSignUpArgs['signUpInput'],
    text: string,
  ) => {
    if (!name) return;
    setCredential(prev => ({
      ...prev,
      [name]: text,
    }));
  };

  // useEffect(() => {
  //   (async () => {
  //     let {status} = await Location.requestForegroundPermissionsAsync();
  //     if (status !== 'granted') {
  //       display(
  //         'warning',
  //         'If tou want to have custom lyrics based on your language, please accept to share your location'
  //       );
  //       return;
  //     }

  //     const location = await Location.getCurrentPositionAsync({});
  //     const address = await Location.reverseGeocodeAsync(location.coords);
  //     changeText('location', address[0].isoCountryCode || '');
  //   })();
  // }, []);

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <HideKeyboard>
        <View style={tw`w-10/12 mx-auto`}>
          <Text type="MontserratSemiBold" style={`font-bold text-2xl`}>
            Ready to become {'\n'} the best artist !
          </Text>

          <View style={tw`mt-10 w-full gap-5`}>
            <Input
              onChangeText={t => changeText('email', t)}
              value={credential.email}
              title="Email"
              placeholder="je@gmail.fr"
            />
            <Input
              onChangeText={t => changeText('artistName', t)}
              value={credential.artistName}
              title="Nom d'artiste"
              type="text"
              placeholder="sunly"
            />
            <Input
              onChangeText={t => changeText('password', t)}
              value={credential.password}
              title="Mot de passe"
              type="password"
              placeholder="****"
            />
            <Button
              loading={loading}
              variant="gradientPrimary"
              text="Créer un compte"
              onPress={handleSignUp}
              style={`w-8/12 mx-auto mt-4 h-10 rounded-xl`}
            />
          </View>
          <View style={tw`mt-7`}>
            <Text style="font-thin" type="MontserratThin">
              Vous avez déjà un compte ?{' '}
              <Text
                onPress={() => redirect()}
                style={`underline`}
                type="MontserratMedium">
                Connectez-vous
              </Text>
            </Text>
            <View style={tw`pt-10`}>
              <Button
                text="Se connecter avec google"
                variant="ghost"
                onPress={() => {}}
                icon="google"
              />
            </View>
          </View>
        </View>
      </HideKeyboard>
    </Layout>
  );
};

export default RegisterScreen;
