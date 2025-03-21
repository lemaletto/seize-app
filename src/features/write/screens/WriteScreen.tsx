import {TypeWriterContextProvider} from '../contexts';
import {WriteContainer} from '../containers';
import {useEffect} from 'react';
import {getData} from '../../../services';
import {useNavigation} from '@react-navigation/native';
import {RootNavigationProp} from '../../../navigation';

export const WriteScreen = () => {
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
