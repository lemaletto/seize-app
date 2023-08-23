import {StyleSheet, View, ActivityIndicator} from 'react-native';
import tw from 'twrnc';
import {Text, Icon, Layout} from '../theme/components';
import {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../types';
import {COLORFUL_IMG} from '../theme/constant';

const LoadingScreen = () => {
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<RootNavigationProp>();

  useEffect(() => {
    setTimeout(async () => {
      setLoading(false);
      await new Promise((res) => setTimeout(res, 2000));
      navigation.navigate('FeedScreen');
    }, 3000);
  }, []);

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <View style={tw`w-10/12 mx-auto flex-1`}>
        <Text
          type="MontserratBold"
          style={`text-center text-white font-bold text-[30px] tracking-wide`}
        >
          Seize
        </Text>
        {loading ? (
          <View>
            <Text
              type="MontserratExtraLight"
              style="text-center my-10 text-white font-thin text-[16px] tracking-wide"
            >
              Your masterpiece is being shared
            </Text>
            <ActivityIndicator />
          </View>
        ) : (
          <View>
            <Text
              type="MontserratLight"
              style="text-center mt-10 mb-5 text-white font-thin text-[16px] tracking-wide"
            >
              Success ! Redirecting to the feeds..
            </Text>
            <View style={tw`flex-row justify-center`}>
              <Icon name="check" size={30} color="#23ff4b" />
            </View>
          </View>
        )}
      </View>
    </Layout>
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
