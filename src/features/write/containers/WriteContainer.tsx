import React from 'react';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {View} from 'react-native';
import {MotiView} from 'moti';

const WriteContainer = () => {
  const {currentStep} = useTypeWriterContext();

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <TypeWriter />
          </MotiView>
        );
      case WriteStepsEnum.SelectInfos:
        return (
          <MotiView entering={FadeIn} exiting={FadeOut}>
            <LyricsInfos />
          </MotiView>
        );
      default:
        return <></>;
    }
  };

  return <View>{renderWriteBySteps()}</View>;
};

export default WriteContainer;
