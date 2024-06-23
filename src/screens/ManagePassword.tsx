import React, {useState} from 'react';
import {SafeAreaView, View} from 'react-native';
import {Button, Gutter, Input, Layout, Text} from '../theme/components';
import tw from 'twrnc';

const ManagePassword = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  return (
    <Layout variant="secondary">
      <Gutter>
        <SafeAreaView>
          <View style={tw`mb-10`}>
            <Text type="semiBold" style="text-2xl">
              Manage passwords
            </Text>
          </View>

          <View style={tw`gap-7`}>
            <View style={tw`gap-2`}>
              <Text>Votre mot de passe actuel</Text>
              <Input
                type="password"
                className="text-sm"
                value={currentPassword}
                onChangeText={t => setCurrentPassword(t)}
              />
            </View>
            <View className="gap-2 mb-2">
              <Text>Votre nouveau mot de passe</Text>
              <Input
                type="password"
                className="text-sm"
                value={newPassword}
                onChangeText={t => setNewPassword(t)}
              />
            </View>
            <View style={tw`gap-3`}>
              <Button
                text="Changer"
                onPress={() => {
                  console.log('changing password');
                }}
              />
              <Button
                variant="quiet"
                text="Envoyer un mot de passe temporaire"
                onPress={() => {
                  console.log('envoie un message temporaire');
                }}
              />
            </View>
          </View>
        </SafeAreaView>
      </Gutter>
    </Layout>
  );
};

export default ManagePassword;
