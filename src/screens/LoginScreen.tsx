import {View} from 'react-native';
import {
  Input,
  Text,
  Button,
  Layout,
  HideKeyboard,
  Gutter,
} from '../theme/components';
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

  const [signIn, {data, loading}] = useMutation(SIGN_IN);
  const [getMe, {data: getMeData}] = useLazyQuery<GetMeQuery>(GET_ME);
  const {setIsLoggedIn} = useAuthContext();
  const {display} = useToast();
  const [inputError, setInputError] = useState(false);

  const navigation = useNavigation<RootNavigationProp>();

  const errorMessage = (error: Error) => {
    const reg = new RegExp(/Network request failed/, 'g');
    const regError = error.message.match(reg);

    if (regError && regError[0] === 'Network request failed') {
      return 'Vérifiez votre connexion internet !';
    }

    if (error.message.match(/USER_NOT_FOUND/)) {
      return "Utilisateur introuvable, si vous n'avez pas encore de compte, veuillez en créer un";
    }
    return 'Veuillez réessayer plus tard';
  };

  const login = async () => {
    if (!credential.name || !credential.password) {
      setInputError(true);
      return;
    }

    try {
      await signIn({
        variables: {
          name: credential.name,
          password: credential.password,
        },
      });
    } catch (error) {
      display('error', 'An Error Occured', errorMessage(error as Error));
    }
  };

  const changeText = (text: string, name?: keyof MutationSignInArgs) => {
    if (!name) return;
    setCredential(prev => ({
      ...prev,
      [name]: text,
    }));
  };

  useEffect(() => {
    (async () => {
      if (!data) return;
      await storeData('token', data.signIn.token);
      await getMe();
    })();
  }, [data]);

  useEffect(() => {
    (async () => {
      if (getMeData && getMeData.getMe) {
        const firstConnectionChecked = await getData('firstConnection');
        if (!firstConnectionChecked) {
          navigation.navigate('GetStartedScreen');
        } else {
          setIsLoggedIn(true);
          navigation.replace('HomeScreen');
        }
      }
    })();
  }, [getMeData]);

  const onFocus = () => {
    inputError && setInputError(false);
  };

  const onChangeText = (text: string, name?: keyof MutationSignInArgs) => {
    inputError && setInputError(false);

    changeText(text, name);
  };

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <HideKeyboard>
        <Gutter>
          <Text style={`font-bold text-2xl`} type="semiBold">
            Welcome Back !
          </Text>
          <View style={tw`mt-10 w-full gap-4`}>
            <Input
              value={credential.name}
              onChangeText={t => onChangeText(t, 'name')}
              title="Email / Nom d'artiste"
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
              placeholder="*******"
              onFocus={onFocus}
              error={inputError}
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
            <Text type="thin">
              Vous n'avez pas de compte ?{' '}
              <Text
                onPress={() => navigation.navigate('RegisterScreen')}
                style={`underline`}
                type="mid">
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
        </Gutter>
      </HideKeyboard>
    </Layout>
  );
};

export default LoginScreen;
