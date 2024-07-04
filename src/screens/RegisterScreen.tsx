import {View, Platform} from 'react-native';
import * as RNLocalize from 'react-native-localize';
import {useNavigation} from '@react-navigation/native';
import tw from 'twrnc';
import {useLazyQuery, useMutation} from '@apollo/client';
import {
  Input,
  Button,
  Text,
  Layout,
  HideKeyboard,
  Gutter,
} from '../theme/components';
import {RootNavigationProp} from '../types';
import {COLORFUL_IMG} from '../theme/constant';
import {useState} from 'react';
import {
  GetMeQuery,
  GetMeQueryVariables,
  MutationSignUpArgs,
  SignUpMutation,
  SignUpMutationVariables,
} from '../generated';
import {GET_ME, SIGN_UP, getSystemLocale} from '../features/user';
import {useAuthContext, useToast} from '../context';
import {storeData} from '../services';
import {imgs} from '../theme/image';

const RegisterScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [credential, setCredential] = useState<
    MutationSignUpArgs['signUpInput']
  >({
    email: '',
    password: '',
    artistName: '',
  });
  const {display} = useToast();
  const {setIsFirstTimeConnected, setIsLoggedIn} = useAuthContext();

  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
      );
  };

  const [getMe] = useLazyQuery<GetMeQuery, GetMeQueryVariables>(GET_ME);

  const [inputError, setInputError] = useState(false);

  const [signUp, {loading}] = useMutation<
    SignUpMutation,
    SignUpMutationVariables
  >(SIGN_UP);

  const handleSignUp = async () => {
    const {email, artistName, password} = credential;

    if (!email || !validateEmail(email) || !artistName || !password) {
      setInputError(true);
      return;
    }

    try {
      const {data} = await signUp({
        variables: {
          signUpInput: {
            artistName,
            email,
            password,
            location: RNLocalize.getCountry(),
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
          'Cannot create an account, try to sign in',
        );
      }
      await storeData('token', token);
      await getMe();

      setIsFirstTimeConnected(true);
      setIsLoggedIn(true);
    } catch (error: any) {
      console.error(error);
      let message = 'please try later';
      if (error?.message?.match(/USER_EXISTS/)) {
        message = 'Utilisateur existant';
      }
      display('error', 'An Error Occured', message);
    }
  };

  const redirect = () => {
    navigation.navigate('LoginScreen');
  };

  const changeText = (
    text: string,
    name: keyof MutationSignUpArgs['signUpInput'],
  ) => {
    if (!name) return;
    setCredential(prev => ({
      ...prev,
      [name]: text,
    }));
  };

  const onFocus = () => {
    inputError && setInputError(false);
  };

  const onChangeText = (
    text: string,
    name: keyof MutationSignUpArgs['signUpInput'],
  ) => {
    inputError && setInputError(false);

    changeText(text, name);
  };

  return (
    <Layout variant="primary" image={imgs.boite}>
      <HideKeyboard>
        <Gutter style="justify-center">
          <Text type="semiBold" style={`font-bold text-2xl`}>
            Ready to become {'\n'}the best artist !
          </Text>

          <View style={tw`mt-10 w-full gap-5`}>
            <Input
              onChangeText={t => onChangeText(t, 'email')}
              value={credential.email}
              title="Email"
              placeholder="je@gmail.fr"
              onFocus={onFocus}
              error={inputError}
            />
            <Input
              onChangeText={t => onChangeText(t, 'artistName')}
              value={credential.artistName}
              title="Nom d'artiste"
              type="text"
              placeholder="sunly"
              onFocus={onFocus}
              error={inputError}
            />
            <Input
              onChangeText={t => onChangeText(t, 'password')}
              value={credential.password}
              title="Mot de passe"
              type="password"
              placeholder="******"
              onFocus={onFocus}
              error={inputError}
            />
            <Button
              loading={loading}
              variant="outlined"
              text="Créer un compte"
              onPress={handleSignUp}
              style={`w-8/12 mx-auto mt-4 h-10`}
            />
          </View>
          <View style={tw`mt-7`}>
            <Text style="font-thin" type="thin">
              Vous avez déjà un compte ?{' '}
              <Text onPress={() => redirect()} style={`underline`} type="mid">
                Connectez-vous
              </Text>
            </Text>
            <View style={tw`pt-10`}>
              {/* <Button
                text="Se connecter avec google"
                variant="ghost"
                onPress={() => {}}
                icon="google"
              /> */}
            </View>
          </View>
        </Gutter>
      </HideKeyboard>
    </Layout>
  );
};

export default RegisterScreen;
