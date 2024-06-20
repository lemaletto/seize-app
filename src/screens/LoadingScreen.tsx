import {
  StyleSheet,
  View,
  ActivityIndicator,
  SafeAreaView,
  Image,
  Dimensions,
} from 'react-native';
import tw from 'twrnc';
import {Text, Icon} from '../theme/components';
import {useEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {RootNavigationProp} from '../types';
import {BEACH_IMG} from '../theme/constant';
import {MotiImage} from 'moti';
import LinearGradient from 'react-native-linear-gradient';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<RootNavigationProp>();
  const route = useRoute<any>();
  const imageUrl = route.params?.imageUrl || BEACH_IMG;

  useEffect(() => {
    setTimeout(async () => {
      setLoading(false);
      await new Promise(res => setTimeout(res, 2000));
      navigation.reset({
        index: 0,
        routes: [{name: 'HomeScreen'}],
      });
    }, 4500);
  }, []);

  return (
    <LinearGradient
      start={{x: 1, y: 0.1}}
      end={{x: 0.1, y: 0.9}}
      locations={[0.3, 0.9]}
      colors={['#060FE9', '#615eff']}
      style={tw`w-full h-full flex-row justify-center items-center`}>
      <MotiImage
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0`}
        source={{uri: imageUrl}}
        resizeMode="cover"
        from={{opacity: 0.6}}
        animate={{opacity: 0.9}}
        blurRadius={20}
        transition={{
          type: 'timing',
          duration: 200,
        }}
      />
      <View style={tw`w-10/12 mx-auto`}>
        <Text
          type="dark"
          style={`text-center text-white font-bold text-[30px] tracking-wide`}>
          Seize
        </Text>
        {loading ? (
          <View>
            <Text
              type="extraLight"
              style="text-center my-10 text-white font-thin text-[16px] tracking-wide">
              Your masterpiece is being shared
            </Text>
            <ActivityIndicator />
          </View>
        ) : (
          <View>
            <Text
              type="light"
              style="text-center mt-10 mb-5 text-white font-thin text-[16px] tracking-wide">
              Success ! Redirecting to the feeds..
            </Text>
            <View style={tw`flex-row justify-center`}>
              <Icon name="check" size={30} color="#9db7f2" />
            </View>
          </View>
        )}
      </View>
    </LinearGradient>
  );
};

export default LoadingScreen;
const styles = StyleSheet.create({
  img: {},
  container__img: {},
  container__img__layer: {
    position: 'absolute',
    bottom: '0%',
    width: '100%',
    height: '100%',
    zIndex: 10,
    linearGradient: {
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 5,
      height: 200,
      width: 350,
    },
  },
});
