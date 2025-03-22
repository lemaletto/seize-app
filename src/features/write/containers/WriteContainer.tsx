import React, {useEffect} from 'react';
import {LyricsInfos, TypeWriter} from '../components';
import {WriteStepsEnum} from '../steps';
import {useTypeWriterContext} from '../contexts/TypeWriterContext';
import {
  Dimensions,
  Image,
  KeyboardAvoidingView,
  SafeAreaView,
  View,
} from 'react-native';
import {useToast, useSound} from '@context';
import {RouteProp, useIsFocused, useRoute} from '@react-navigation/native';
import {RootStackParamList} from '@navigation';
import {IS_IOS} from '../../../config/constants';
import {client} from '@services';
import {GetSoundtrackQuery, GetSoundtrackQueryVariables} from '@generated';
import {GET_SOUNDTRACK} from '../../soundtrack/queries';
import {useDimensions} from '@hooks';
import {Button, Gutter, Text} from '@theme/components';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';

const WriteContainer = () => {
  const {currentStep, lyricsInput, previousStep, setCurrentLyricsInput} =
    useTypeWriterContext();
  const {display} = useToast();
  const {screenHeight} = useDimensions();

  const route = useRoute<RouteProp<RootStackParamList, 'Write'>>();

  const {setSoundtrack, removeTrack} = useSound();
  const isScreenFocused = useIsFocused();

  useEffect(() => {
    (async () => {
      if (route.params?.soundtrackId) {
        setCurrentLyricsInput('soundtrackId', route.params.soundtrackId);
        const {data} = await client.query<
          GetSoundtrackQuery,
          GetSoundtrackQueryVariables
        >({
          query: GET_SOUNDTRACK,
          variables: {
            id: route.params.soundtrackId,
          },
        });

        const soundlinkUrl = data.getSoundtrack?.url;
        if (!soundlinkUrl) {
          return display('error', 'This soundtrack cannot be used');
        }

        setTimeout(() => setSoundtrack(soundlinkUrl), 1000);
      }
    })();
  }, [route.params?.soundtrackId]);

  useEffect(() => {
    if (lyricsInput.soundtrack) {
      setSoundtrack(lyricsInput.soundtrack);
    }
  }, [lyricsInput.soundtrack]);

  useEffect(() => {
    (async () => {
      if (!isScreenFocused) {
        await removeTrack();
        if (currentStep === WriteStepsEnum.SelectInfos) {
          previousStep();
        }
      }
    })();
  }, [isScreenFocused]);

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

  const handleImageError = () => {
    display(
      'error',
      'Impossible de récupérer cette image',
      'Veuillez en sélectionner une autre',
    );
  };

  return (
    <>
      <Image
        className="absolute h-full z-10 w-full top-0 left-0"
        onError={handleImageError}
        source={{uri: lyricsInput.picture}}
        resizeMode="cover"
        blurRadius={30}
      />
      <SafeAreaView className="flex-1 z-20">
        <KeyboardAvoidingView className="flex-1">
          <Gutter>
            <View className="flex-1">{renderWriteBySteps()}</View>
          </Gutter>
        </KeyboardAvoidingView>
      </SafeAreaView>

      {true ? (
        <Animated.View
          entering={FadeIn}
          exiting={FadeOut}
          style={{gap: 42}}
          className="absolute px-4 bottom-0 z-20 left-0 w-full">
          <View className="bg-gray-300 opacity-60 px-2 border border-t-1 border-x-1 py-4 rounded-t-lg w-full flex-row items-center justify-between">
            <View className="sm:6/12 md:w-8/12 lg:w-full">
              <Text numberOfLines={1}>
                Type Beat - La feve x Jueve dzjndza dazhkjdzha dzauhdz
              </Text>
            </View>
            <View className="flex-row" style={{gap: 3}}>
              <Button
                className="w-7 h-3 rounded-full"
                variant="ghost"
                text="dza"
                onPress={() => {}}
              />
              <Button
                className="w-7 h-3 rounded-full"
                variant="ghost"
                onPress={() => {}}
              />
              <Button
                className="w-7 h-3 rounded-full"
                variant="ghost"
                onPress={() => {}}
              />
            </View>
          </View>
        </Animated.View>
      ) : (
        <></>
      )}
    </>
  );
};

export default WriteContainer;
