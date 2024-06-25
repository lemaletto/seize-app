import {View} from 'react-native';
import {Button, Text, Layout} from '../theme/components';
import {COLORFUL_IMG} from '../theme/constant';
import tw from 'twrnc';
import {storeData} from '../services';
import {useAuthContext} from '../context';
import {useEffect} from 'react';

const GetStarted = () => {
  const {setIsFirstTimeConnected} = useAuthContext();

  useEffect(() => {
    (async () => {
      await start();
    })();
  }, []);

  const start = async () => {
    await storeData('firstConnection', 'true');
  };

  const goToFeed = () => {
    setIsFirstTimeConnected(false);
  };

  return (
    <Layout variant="primary" image={COLORFUL_IMG}>
      <View style={tw`w-10/12 mx-auto flex-1`}>
        <Text
          type="semiBold"
          style="text-center text-white font-bold text-[30px] tracking-wide">
          Salut,
        </Text>
        <Text
          type="extraLight"
          style="text-center my-10 text-white font-thin text-[16px] tracking-wide">
          Nous sommes ravis de voir que tant de musicien·ne·s talentueux·ses et
          d'artistes utilisent notre application pour créer.
        </Text>
        <Button
          text="Get Started"
          onPress={goToFeed}
          variant="outlined"
          style="rounded-md"
        />
      </View>
    </Layout>
  );
};

export default GetStarted;
