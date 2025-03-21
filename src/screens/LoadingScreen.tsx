import {
  StyleSheet,
  View,
  ActivityIndicator,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import tw from 'twrnc';
import {Text, Icon} from '../theme/components';
import {useEffect, useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {RootNavigationProp} from '../navigation';
import {BEACH_IMG} from '../theme/constant';
import {FallbackImage} from '../shared/components';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<RootNavigationProp>();
  const route = useRoute<any>();
  const imageUrl = route.params?.imageUrl || BEACH_IMG;
  const [imageLoading, setImageLoading] = useState(false);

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
    <SafeAreaView style={tw`flex-1 items-center justify-center`}>
      <FallbackImage
        loading={imageLoading}
        setLoading={setImageLoading}
        style={`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0`}
        image={imageUrl}
        resizeMode="cover"
        blurRadius={20}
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
    </SafeAreaView>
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
