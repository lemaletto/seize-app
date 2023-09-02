import React from 'react';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {View} from 'react-native';

const WriteContainer = () => {
  const {currentStep} = useTypeWriterContext();

  const renderWriteBySteps = () => {
    switch (currentStep) {
      case WriteStepsEnum.WriteASeize:
        return (
          <Animated.View entering={FadeIn} exiting={FadeOut}>
            <TypeWriter />
          </Animated.View>
        );
      case WriteStepsEnum.SelectInfos:
        return (
          <Animated.View entering={FadeIn} exiting={FadeOut}>
            <LyricsInfos />
          </Animated.View>
        );
      default:
        return <></>;
    }
  };

  return <View>{renderWriteBySteps()}</View>;
};

export default WriteContainer;
