import {View} from 'react-native';
import {Button, Text, Layout, Gutter} from '../../../theme/components';
import {storeData} from '../../../services';
import {useAuthContext} from '../../../context';
import {useEffect} from 'react';
import {images} from '../../../theme/images';

export const GetStartedScreen = () => {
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
    <Layout variant="primary" image={images.melo}>
      <Gutter style="justify-center">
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
      </Gutter>
    </Layout>
  );
};
