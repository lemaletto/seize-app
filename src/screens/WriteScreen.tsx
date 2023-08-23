import LyricsMachine from '../features/write/components/LyricsMachine';
import LyricsInfos from '../features/write/components/LyricsInfos';
import {useState} from 'react';
import {View} from 'react-native';
import {WriteStepsEnum} from '../features/write/steps';

const WriteScreen = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return <LyricsMachine setCurrentStep={setCurrentStep} />;
      case WriteStepsEnum.SelectInfos:
        return <LyricsInfos setCurrentStep={setCurrentStep} />;
      default:
        return <></>;
    }
  };

  return <View>{renderWriteBySteps()}</View>;
};

export default WriteScreen;
