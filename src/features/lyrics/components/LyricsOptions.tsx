import React from 'react';
import {Text, Badge, Button} from '../../../theme/components';
import {View, TextInput, TouchableOpacity} from 'react-native';
import tw from 'twrnc';
import {ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';

const LyricsOptions = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const options = [
    {
      placeholder: '130',
      maxLength: 3,
      text: 'BPM',
    },
  ];

  const moods = [
    {
      name: 'Love',
    },
    {
      name: 'Emotional',
    },
    {
      name: 'Dance',
    },
    {
      name: 'Ego Trip',
    },
    {
      name: 'Boom Bap',
    },
  ];

  const genre = [
    {
      name: 'Drill',
    },
    {
      name: 'Emotional',
    },
    {
      name: 'Boom Bap',
    },
    {
      name: 'Jersey',
    },
    {
      name: 'Disco',
    },
    {
      name: 'Pop',
    },
  ];

  const sendLyrics = () => {
    navigation.navigate('LoadingScreen');
  };
  return (
    <View>
      <Text type="MontserratBold" style="text-2xl mb-5 text-center">
        About your lyrics
      </Text>
      {options.map((item, id) => (
        <View style={tw`flex-row mb-5 items-center`} key={id}>
          <TextInput
            placeholder={item.placeholder}
            style={tw`text-xl bg-white text-black font-bold items-center w-15 mr-4 pb-1 rounded-md px-3`}
            maxLength={item.maxLength}
          />
          <Text style="text-xl">{item.text}</Text>
        </View>
      ))}

      <View style={tw` mb-5`}>
        <Text type="MontserratBold" style="text-2xl">
          Moods
        </Text>
        <ScrollView
          horizontal
          style={tw`flex-row mt-3 `}
          showsHorizontalScrollIndicator={false}
        >
          {moods.map((item, id) => (
            <TouchableOpacity style={tw`mr-2`} key={id}>
              <Badge
                text={item.name}
                style="text-xl"
                state="Default"
                textStyle="text-sm"
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      <View style={tw` mb-10`}>
        <Text type="MontserratBold" style="text-2xl">
          Genre
        </Text>
        <ScrollView
          horizontal
          style={tw`flex-row mt-3 `}
          showsHorizontalScrollIndicator={false}
        >
          {genre.map((item, id) => (
            <TouchableOpacity style={tw`mr-2`} key={id}>
              <Badge
                text={item.name}
                style="text-xl"
                state="Default"
                textStyle="text-sm"
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
};

export default LyricsOptions;
