import React from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {Layout, Text, Button} from '../theme/components';
import tw from 'twrnc';
import {RootNavigationProp} from '../types';

const CtaScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const cta = [
    {
      text: 'Mettre en ligne une prod',
      tag: 'uploadProd',
    },
    {
      text: 'Écrire un seize',
      tag: 'writeLyrics',
    },
    {
      text: 'Défis',
      tag: 'challenge',
    },
    {
      text: 'Duo',
      tag: 'duo',
    },
  ];

  const handleCta = (action: string) => {
    switch (action) {
    }
  };
  return (
    <Layout variant="secondary">
      <SafeAreaView>
        <View style={tw`mt-10 w-11/12 mx-auto`}>
          <Text type="MontserratThin" style="text-center text-2xl">
            Choose a
          </Text>
          <Text
            type="AlexBrush"
            style={`text-center text-[#7D7AFF] text-[40px]`}
          >
            action
          </Text>
          <View
            style={tw`w-9/12 mx-auto mt-5 h-10/12 items-center justify-center`}
          >
            {cta.map((item, id) => (
              <Button
                key={id}
                text={item.text}
                variant="gradientSecondary"
                onPress={() => handleCta(item.tag)}
                style="py-4 rounded-lg mb-5"
              />
            ))}
          </View>
        </View>
      </SafeAreaView>
    </Layout>
  );
};

export default CtaScreen;
