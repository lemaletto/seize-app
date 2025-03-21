import {useNavigation} from '@react-navigation/native';
import {Text, Button} from '../theme/components';
import {DEFAULT_PERSON} from '../theme/constant';
import {useEffect, useState} from 'react';
import {SafeAreaView, View, Image, Dimensions} from 'react-native';
import {RootNavigationProp} from '../navigation';

const RenderingScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const [timer, setTimer] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 10);

    if (timer === 100) {
      navigation.navigate('Share');
      clearInterval(id);
    }
    return () => clearInterval(id);
  }, [timer]);

  return (
    <SafeAreaView className="relative">
      <Image
        source={{uri: DEFAULT_PERSON}}
        resizeMode="cover"
        blurRadius={20}
        className={`absolute w-full h-[${
          Dimensions.get('window').height
        }px] top-0 left-0 opacity-90`}
      />
      <View className="h-full items-center justify-center">
        <Button
          onPress={() => {}}
          variant="gradientPrimary"
          text={`${timer}%`}
          style="w-30 h-30 rounded-full"
        />
        <View className="w-11/12 mx-auto mt-10 items-center">
          <Text type="extraLight" style="text-2xl mb-3">
            Wait !
          </Text>
          <Text type="extraLight" style="text-xl">
            Your masterpiece is getting <Text type="bold">ready</Text>{' '}
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default RenderingScreen;
