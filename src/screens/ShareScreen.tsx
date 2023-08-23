import {Text, Icon, IconVariant} from '../theme/components';
import {Button} from '../theme/components';
import {LinearGradient} from 'react-native-linear-gradient';
import {View, Image, TouchableOpacity} from 'react-native';
import tw from 'twrnc';
import {COLORFUL_IMG} from '../theme/constant';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../types';

const ShareScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const shareButtons = [
    {
      size: 25,
      name: 'downloadOutline',
      tag: 'download',
    },
    {
      size: 20,
      name: 'tiktok',
      tag: 'shareTiktok',
    },
    {
      size: 25,
      name: 'instagram',
      tag: 'shareInstagram',
    },
  ];

  const setShareActions = (tag: string) => {};

  const cancel = () => {
    navigation.navigate('HomeScreen');
  };

  return (
    <View style={tw`bg-[#0F1112] w-full h-full justify-end`}>
      <View style={tw`w-10/12 mx-auto`}>
        <Text type="MontserratExtraLight" style="text-2xl text-center">
          Share this to your community
        </Text>
        <Button
          onPress={() => {}}
          variant="gradientPrimary"
          text="Publish"
          style="h-10 w-7/12 rounded-lg my-5"
        />
      </View>
      <View style={tw`w-full h-9/12 rounded-t-2xl overflow-hidden relative`}>
        <TouchableOpacity
          style={tw`absolute top-5 left-5 z-2`}
          onPress={() => cancel()}>
          <Icon name="chevronDown" style="" />
        </TouchableOpacity>
        <LinearGradient
          start={{x: 1, y: 0.1}}
          end={{x: 0.1, y: 0.9}}
          locations={[0.3, 0.9]}
          colors={['#060FE9', '#615eff']}
          style={tw`w-full h-full flex-row justify-center items-center`}>
          <View style={tw`w-8/12 h-9/12 justify-between`}>
            <View style={tw`h-8/12 w-full rounded-lg overflow-hidden relative`}>
              <View
                style={tw.style(
                  `absolute top-0 left-0 h-full w-full items-center justify-center z-2`,
                )}>
                <Icon
                  name="playOutline"
                  size={30}
                  style="relative left-1"></Icon>
              </View>
              <Image
                blurRadius={10}
                source={{uri: COLORFUL_IMG}}
                style={tw`w-full h-full`}
                resizeMode="cover"
              />
            </View>
            <View>
              <View style={tw`flex-row w-full justify-between items-center`}>
                {shareButtons.map((item, id) => (
                  <Icon
                    key={id}
                    name={item.name as keyof typeof IconVariant}
                    size={item.size}
                  />
                ))}
              </View>
            </View>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
};

export default ShareScreen;
