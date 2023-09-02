import React from 'react';
import {Text, Badge} from '../../../theme/components';
import {View, TouchableOpacity} from 'react-native';
import tw from 'twrnc';
import {ScrollView} from 'react-native';

const LyricsOptions = () => {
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

  return (
    <View>
      <Text type="regular" style="text-xl mb-5 text-center">
        About your lyrics
      </Text>
      <View style={tw`gap-2 mb-5`}>
        <Text type="light" style="text-[17px]">
          Tags
        </Text>
        <View style={tw`flex-row items-center gap-1`}>
          <Text type="extraLight" style="text-[14px]">
            Ajouter des tags pour exprimer votre
          </Text>
          <Text type="extraLight" style="text-purple-200 text-[14px]">
            mood
          </Text>
        </View>
        <ScrollView
          horizontal
          style={tw`flex-row`}
          showsHorizontalScrollIndicator={false}>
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
    </View>
  );
};

export default LyricsOptions;
