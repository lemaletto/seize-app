import {useNavigation} from '@react-navigation/native';
import {Text, Button} from '../theme/components';
import {DEFAULT_PERSON} from '../theme/constant';
import {useEffect, useState} from 'react';
import {SafeAreaView, View, Image, Dimensions} from 'react-native';
import tw from 'twrnc';
import {RootNavigationProp} from '../types';

const RenderingScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [timer, setTimer] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 10);

    if (timer === 100) {
      navigation.navigate('ShareScreen');
      clearInterval(id);
    }
    return () => clearInterval(id);
  }, [timer]);

  return (
    <SafeAreaView style={tw`relative`}>
      <Image
        source={{uri: DEFAULT_PERSON}}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0 opacity-90`}
      />
      <View style={tw`h-full items-center justify-center`}>
        <Button
          onPress={() => {}}
          variant="gradientPrimary"
          text={`${timer}%`}
          style="w-30 h-30 rounded-full"
        />
        <View style={tw`w-11/12 mx-auto mt-10 items-center`}>
          <Text type="MontserratExtraLight" style="text-2xl mb-3">
            Wait !
          </Text>
          <Text type="MontserratExtraLight" style="text-xl">
            Your masterpiece is getting <Text type="MontserratBold">ready</Text>{' '}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RenderingScreen;
