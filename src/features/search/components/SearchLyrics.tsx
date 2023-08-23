import React from 'react';
import tw from 'twrnc';
import {View, Image, TouchableOpacity} from 'react-native';
import {Badge, Text} from '../../../theme/components';
import {Lyrics} from '../../../generated';

type Props = {
  lyrics: Lyrics;
  onPress: () => void;
};

const SearchLyrics = ({lyrics, onPress}: Props) => {
  return (
    <TouchableOpacity style={tw`flex-row h-20`} onPress={onPress}>
      <View style={tw`flex-2`}>
        <View style={tw`w-full h-full rounded-lg overflow-hidden relative`}>
          <Image
            blurRadius={10}
            source={{uri: lyrics.picture}}
            resizeMode="cover"
            style={tw`w-full h-full`}
          />
        </View>
      </View>
      <View style={tw`flex-4 ml-2 justify-between`}>
        <View style={tw`flex-row items-center`}>
          <Text type="MontserratThin">pop_smoke</Text>
          <Text style="mx-2">•</Text>
          <Text>
            {lyrics.title.length > 16
              ? `${lyrics.title.substring(0, 16)}...`
              : lyrics.title}
          </Text>
        </View>
        <View style={tw`flex-row items-center`}>
          <Text type="MontserratThin" style="text-3">
            {lyrics.text.length} mesures
          </Text>
        </View>
        <View style={tw`flex-row items-center`}>
          <Badge state="Active" text="Drill" style="mr-2" />
          <Badge state="Active" text="Emotional" style="mr-2" />
          <Badge state="Default" text="+10 more" style="mr-2" />
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SearchLyrics;
