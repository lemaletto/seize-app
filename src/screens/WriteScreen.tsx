import {TypeWriter, LyricsInfos} from '../features/write/components';
import {useState} from 'react';
import {View} from 'react-native';
import {WriteStepsEnum} from '../features/write/steps';
import {CreateLyricsInput} from '../generated';
import {imgs} from '../theme/image';
import {sampleLyrics} from '../mock/data';

const WriteScreen = () => {
  const DEFAULT_DATA: CreateLyricsInput = {
    picture: imgs.seize_background,
    text: sampleLyrics,
    title: 'Sound of the silence',
  };

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [text, setText] = useState<CreateLyricsInput>(DEFAULT_DATA);

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return (
          <TypeWriter
            currentText={text}
            setText={setText}
            setCurrentStep={setCurrentStep}
          />
        );
      case WriteStepsEnum.SelectInfos:
        return (
          <LyricsInfos currentText={text} setCurrentStep={setCurrentStep} />
        );
      default:
        return <></>;
    }
  };

  return <View>{renderWriteBySteps()}</View>;
};

export default WriteScreen;
