import {SafeAreaView} from 'react-native';
import {Gutter} from '@theme/components';
import {TypeWriterProvider} from '../contexts';
import {WriteContainer} from '../containers';

export const WriteScreen = () => {
  return (
    <TypeWriterProvider>
      <WriteContainer />
    </TypeWriterProvider>
  );
};
