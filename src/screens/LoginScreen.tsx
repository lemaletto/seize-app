import {View} from 'react-native';
import {Input, Text, Button, Layout, HideKeyboard} from '../theme/components';
import {COLORFUL_IMG} from '../theme/constant';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../types';
import {useEffect, useState} from 'react';
import {useLazyQuery, useMutation} from '@apollo/client';
import tw from 'twrnc';
import {SIGN_IN} from '../features/user/mutations';
import {getData, storeData} from '../services';
import {useAuthContext, useToast} from '../context';
import {GetMeQuery, MutationSignInArgs} from '../generated';
import {GET_ME} from '../features/user';

const LoginScreen = () => {
  const [credential, setCredential] = useState<MutationSignInArgs>({
    password: '',
    name: '',
  });

  const [signIn, {data, error, loading}] = useMutation(SIGN_IN);
  const [getMe] = useLazyQuery<GetMeQuery>(GET_ME);
  const {setIsLoggedIn} = useAuthContext();
  const {display} = useToast();

  const navigation = useNavigation<RootNavigationProp>();

  const login = async () => {
    await signIn({
      variables: {
        name: credential.name,
        password: credential.password,
      },
    });
  };

  const changeText = (text: string, name?: keyof MutationSignInArgs) => {
    if (!name) return;
    setCredential((prev) => ({
      ...prev,
      [name]: text,
    }));
  };

  useEffect(() => {
    (async () => {
      if (!data) return;
      await storeData('token', data.signIn.token);
      await getMe();
      const firstConnectionChecked = await getData('firstConnection');
      if (!firstConnectionChecked) {
        navigation.navigate('GetStartedScreen');
      } else {
        setIsLoggedIn(true);
      }
    })();
  }, [data]);

  useEffect(() => {
    if (error) {
      display(
        'error',
        'une erreur est survenue',
        'veuillez réessayer plus tard'
      );
    }
  }, [error]);

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <HideKeyboard>
        <View style={tw`w-10/12 mx-auto`}>
          <Text style={`font-bold text-2xl`} type="MontserratBold">
            Welcome Back !
          </Text>
          <View style={tw`mt-10 w-full gap-5`}>
            <Input
              value={credential.name}
              onChangeText={(t) => changeText(t, 'name')}
              title="Email / Nom d'artiste"
              type="text"
              placeholder="sunly"
            />
            <Input
              onChangeText={(t) => changeText(t, 'password')}
              value={credential.password}
              title="Mot de passe"
              type="password"
              placeholder="****"
            />
            <Button
              loading={loading}
              variant="gradientPrimary"
              text="Se connecter"
              onPress={login}
              style={`w-8/12 mx-auto mt-4 h-10 rounded-xl`}
            />
          </View>
          <View style={tw`mt-7`}>
            <Text type="MontserratThin">
              Vous n'avez pas de compte ?{' '}
              <Text
                onPress={() => navigation.navigate('RegisterScreen')}
                style={`underline`}
                type="MontserratMedium"
              >
                Créer un compte
              </Text>
            </Text>
            <View style={tw`mt-7`}>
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

export default LoginScreen;
