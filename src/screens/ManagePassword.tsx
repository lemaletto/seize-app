import React, {useState} from 'react';
import {SafeAreaView, View} from 'react-native';
import {Button, Gutter, Input, Layout, Text} from '../theme/components';
import tw from 'twrnc';
import {useMutation} from '@apollo/client';
import {CHANGE_PASSWORD, RESET_PASSWORD} from '../features/user';
import {
  ChangePasswordMutation,
  ChangePasswordMutationVariables,
  ResetPasswordMutation,
  ResetPasswordMutationVariables,
} from '../generated';
import {useMe} from '../hooks';
import {useToast} from '../context';

const ManagePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const {me} = useMe();
  const [loadingState, setLoadingState] = useState<'change' | 'reset' | null>(
    null,
  );
  const [passwordsDontMatch, setPasswordsDontMatch] = useState(false);

  const [resetPassword] = useMutation<
    ResetPasswordMutation,
    ResetPasswordMutationVariables
  >(RESET_PASSWORD);
  const [changePassword] = useMutation<
    ChangePasswordMutation,
    ChangePasswordMutationVariables
  >(CHANGE_PASSWORD);

  const {display} = useToast();

  const handleResetPassword = async () => {
    try {
      setLoadingState('reset');
      await resetPassword({
        variables: {
          userId: me.id || '',
        },
      });
      display('success', 'Password sent to your email, please check');
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingState(null);
    }
  };

  const handleChangePassword = async () => {
    try {
      setLoadingState('change');
      const {errors} = await changePassword({
        variables: {
          changePasswordInput: {
            currentPassword,
            newPassword,
            userId: me.id || '',
          },
        },
      });
      if (errors) {
        throw new Error(errors[0].message);
      }

      display('success', 'Password changed !');
    } catch (err) {
      if ((err as Error).message.match(/PASSWORDS_DONT_MATCH/)) {
        setPasswordsDontMatch(true);
      }
    } finally {
      setLoadingState(null);
    }
  };

  return (
    <Layout variant="secondary">
      <Gutter>
        <SafeAreaView>
          <View style={tw`mb-10`}>
            <Text type="semiBold" style="text-2xl">
              Manage passwords
            </Text>
          </View>

          <View style={tw`gap-4`}>
            <View style={tw`gap-2`}>
              <Text>Votre mot de passe actuel</Text>
              <Input
                error={passwordsDontMatch ? "Passwords don't match" : undefined}
                type="password"
                value={currentPassword}
                onChangeText={t => {
                  setPasswordsDontMatch(false);
                  setCurrentPassword(t);
                }}
              />
            </View>
            <View style={{gap: 8}}>
              <Text>Votre nouveau mot de passe</Text>
              <Input
                error={passwordsDontMatch ? "Passwords don't match" : undefined}
                type="password"
                value={newPassword}
                onChangeText={t => setNewPassword(t)}
              />
            </View>
            <Text style="text-red-400">
              {/* // todo - change naming */}
              {passwordsDontMatch ? 'Passwords do not match' : ''}
            </Text>
            <View style={tw`gap-3`}>
              <Button
                loading={loadingState === 'change'}
                text="Changer"
                onPress={handleChangePassword}
              />
              <Button
                loading={loadingState === 'reset'}
                variant="quiet"
                text="Envoyer un mot de passe temporaire"
                onPress={handleResetPassword}
              />
            </View>
          </View>
        </SafeAreaView>
      </Gutter>
    </Layout>
  );
};

export default ManagePassword;
