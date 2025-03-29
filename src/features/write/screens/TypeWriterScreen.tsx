import {TypeWriterProvider} from '../contexts';
import {WriteContainer} from '../containers';

export const TypeWriterScreen = () => {
  return (
    <TypeWriterProvider>
      <WriteContainer />
    </TypeWriterProvider>
  );
};
