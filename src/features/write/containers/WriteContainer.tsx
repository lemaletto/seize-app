import React from 'react';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';

const WriteContainer = () => {
  const {currentStep} = useTypeWriterContext();

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return <TypeWriter />;
      case WriteStepsEnum.SelectInfos:
        return <LyricsInfos />;
      default:
        return <></>;
    }
  };

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut}>
      {renderWriteBySteps()}
    </Animated.View>
  );
};

export default WriteContainer;
