import React from 'react';
import {View, ScrollView, Image, SafeAreaView, Dimensions} from 'react-native';
import {Button, Text} from '../../../theme/components';
import tw from 'twrnc';
import {useState} from 'react';
import {LyricsOptions, LyricsText} from '../../lyrics/components';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../types';
import {DEFAULT_PERSON} from '../../../theme/constant';

type Props = {
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
};

const LyricsInfos = ({setCurrentStep}: Props) => {
  const navigation = useNavigation<RootNavigationProp>();
  const [lyricsInfos, setLyricsInfos] = useState({} as Partial<any>);
  return (
    <SafeAreaView>
      <Image
        source={{uri: DEFAULT_PERSON}}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0 opacity-90`}
      />
      <ScrollView horizontal={false} style={tw`h-full`}>
        <View style={tw`w-11/12 mx-auto mb-20`}>
          {/* Header */}
          <View style={tw`w-8/12 mx-auto mb-20`}>
            <Text type="MontserratSemiBold" style="text-2xl text-center">
              pop_smoke
            </Text>
            <View style={tw`w-3/12 mx-auto my-4 h-[1px] bg-[#6e6e6e]`}></View>
            <Text type="MontserratBold" style="text-2xl">
              La vie que je mène
            </Text>
          </View>
          {/* Body */}
          <View style={tw`mb-5`}>
            <LyricsText shrink />
          </View>
          <LyricsOptions />
          {/* Footer */}
          <View>
            <Button
              variant="gradientPrimary"
              onPress={() => navigation.navigate('LoadingScreen')}
              text="SHARE"
              style="rounded-lg"
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LyricsInfos;
