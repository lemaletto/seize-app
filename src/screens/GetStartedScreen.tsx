import {StyleSheet, View} from 'react-native';
import {Button, Text, Layout} from '../theme/components';
import {COLORFUL_IMG} from '../theme/constant';
import tw from 'twrnc';
import {storeData} from '../services';
import {useAuthContext} from '../context';

const GetStarted = () => {
  const {setIsLoggedIn} = useAuthContext();

  const start = async () => {
    await storeData('firstConnection', 'true');
    setIsLoggedIn(true);
  };

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <View style={tw`w-10/12 mx-auto flex-1`}>
        <Text
          type="MontserratBold"
          style="text-center text-white font-bold text-[30px] tracking-wide"
        >
          Seize
        </Text>
        <Text
          type="MontserratExtraLight"
          style="text-center my-10 text-white font-thin text-[16px] tracking-wide"
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
          excepturi sed assumenda
        </Text>

        <Button
          text="Get Started"
          onPress={start}
          variant="gradientPrimary"
          style="h-10 rounded-md shadow-lg"
        />
      </View>
    </Layout>
  );
};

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

export default GetStarted;
