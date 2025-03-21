import {TypeWriterContextProvider} from '../features/write/contexts';
import {WriteContainer} from '../features/write/containers';
import {useEffect} from 'react';
import {getData} from '../services';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../navigation';

const WriteScreen = () => {
  const navigation = useNavigation<RootNavigationProp>();
  // useEffect(() => {
  //   (async () => {
  //     const isTypeWriterFeatureViewed =
  //       (await getData('typeWriterFeatureViewed')) || 'false';
  //     const isTypeWriterFeatureViewedParsed: boolean = JSON.parse(
  //       isTypeWriterFeatureViewed,
  //     );
  //     if (!isTypeWriterFeatureViewedParsed) {
  //       // await storeData('typeWriterFeatureViewed', 'true');
  //       return navigation.navigate('TypeWriterFeaturePresentationScreen');
  //     }
  //   })();
  // }, []);

  return (
    <TypeWriterContextProvider>
      <WriteContainer />
    </TypeWriterContextProvider>
  );
};

export default WriteScreen;
