import {TypeWriterContextProvider} from '../features/write/contexts';
import {WriteContainer} from '../features/write/containers';

const WriteScreen = () => {
  return (
    <TypeWriterContextProvider>
      <WriteContainer />
    </TypeWriterContextProvider>
  );
};

export default WriteScreen;
