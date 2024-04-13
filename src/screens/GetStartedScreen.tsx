import {View} from 'react-native';
import {Button, Text, Layout} from '../theme/components';
import {COLORFUL_IMG} from '../theme/constant';
import tw from 'twrnc';
import {storeData} from '../services';
import {useAuthContext} from '../context';
import {useEffect} from 'react';

const GetStarted = () => {
  const {setIsLoggedIn} = useAuthContext();

  useEffect(() => {
    (async () => {
      await start();
    })();
  }, []);

  const start = async () => {
    await storeData('firstConnection', 'true');
  };

  const goToFeed = () => {
    setIsLoggedIn(true);
  };

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <View style={tw`w-10/12 mx-auto flex-1`}>
        <Text
          type="semiBold"
          style="text-center text-white font-bold text-[30px] tracking-wide">
          Seize
        </Text>
        <Text
          type="extraLight"
          style="text-center my-10 text-white font-thin text-[16px] tracking-wide">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores
          excepturi sed assumenda
        </Text>
        <Button
          text="Get Started"
          onPress={goToFeed}
          variant="gradientPrimary"
          style="h-10 rounded-md shadow-lg"
        />
      </View>
    </Layout>
  );
};

export default GetStarted;
