import React from 'react';
import {Image, Dimensions, FlatList} from 'react-native';
import {View} from 'react-native';
import tw from 'twrnc';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {
  Text,
  Button,
  Input,
  Gutter,
  HideKeyboard,
  Skeleton,
} from '../../../theme/components';
import {imgs} from '../../../theme/image';
import {storeData} from '../../../services';
import {useActionSheet} from '../../../context';
import WriteMachineActions, {ActionSelectionType} from './WriteMachineActions';
import {useTypeWriter} from '../hooks';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useTypeWriterContext} from '../contexts';
import {MotiImage} from 'moti';

const TypeWriter = () => {
  const {top: topInset, bottom: bottomInset} = useSafeAreaInsets();
  const {lyricsInput, setCurrentLyricsInput, nextStep} = useTypeWriterContext();

  const {showActionSheet, hideActionSheet} = useActionSheet();
  const {editLine, handleKeyPressed, nextLine, selectLine, textLines, refs} =
    useTypeWriter({lyricsInputText: lyricsInput.text});

  const complete = async (): Promise<void> => {
    try {
      setCurrentLyricsInput('text', textLines);
      nextStep();
    } catch (error) {
      throw error;
    }
  };

  const saveDraft = async () => {
    try {
      const jsonText = JSON.stringify(lyricsInput);
      const randoUUID = Date.now();
      await storeData(`draft-${randoUUID}-v`, jsonText);
    } catch (error) {
      throw error;
    }
  };

  const changeTitle = (text: string) => {
    setCurrentLyricsInput('title', text);
  };

  const handleActions = (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        console.log('draft');
        break;
      case 'image':
        console.log('image');
        break;
      case 'music':
        console.log('music');
        break;
      default:
        return;
    }

    hideActionSheet();
  };

  const openCTA = () => {
    showActionSheet(<WriteMachineActions actions={handleActions} />);
  };

  const renderHeader = () => {
    return (
      <View style={tw`mt-[${topInset - 10}px] gap-3`}>
        <View style={tw`flex-row justify-end items-center`}>
          <Button
            iconSize={15}
            style="w-9 h-9 rounded-full"
            variant="quiet"
            onPress={openCTA}
            icon="threeDots"
          />
        </View>

        <Text type="semiBold" style="text-2xl text-center">
          pop_smoke
        </Text>
        <View style={tw`mt-2 mb-10`}>
          <Input
            variant="tertiary"
            value={lyricsInput.title}
            onChangeText={changeTitle}
            key="line"
            placeholder="Votre titre..."
          />
        </View>
      </View>
    );
  };

  const renderFooter = () => {
    return (
      <View
        style={tw`flex-row gap-3 items-center justify-center mt-10 mb-[${
          bottomInset + 70
        }]`}>
        <Button
          variant="quiet"
          onPress={saveDraft}
          text="Enregistrer"
          style="rounded-xl flex-1"
        />

        <Button
          variant="primary"
          onPress={complete}
          text="GO"
          style="rounded-xl flex-1"
        />
      </View>
    );
  };

  return (
    <>
      <View
        style={tw`absolute h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0 bg-black`}
      />
      <MotiImage
        source={imgs.seize_background}
        resizeMode="cover"
        blurRadius={20}
        style={tw`absolute  h-[${
          Dimensions.get('window').height
        }px] w-full top-0 left-0`}
        from={{opacity: 0}}
        animate={{opacity: 0.9}}
        transition={{
          type: 'timing',
          duration: 350,
        }}
      />
      <Gutter>
        <HideKeyboard>
          <View style={tw`flex-1`}>
            <View style={tw`my-5 flex-1`}>
              <FlatList
                showsVerticalScrollIndicator={false}
                scrollEnabled
                ListFooterComponent={renderFooter()}
                ListHeaderComponent={renderHeader()}
                data={textLines}
                keyExtractor={lineItem =>
                  `${lineItem?.index || Math.floor(Math.random() * 1000)}`
                }
                renderItem={({item: lineItem}) => (
                  <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <Input
                      ref={refs[lineItem.index]}
                      variant="secondary"
                      onFocus={() => selectLine(lineItem.index)}
                      placeholder="enter line here"
                      onChangeText={line => editLine(line, lineItem.index)}
                      onSubmitEditing={nextLine}
                      blurOnSubmit={false}
                      value={lineItem.line}
                      placeholderTextColor="#a5b5bd"
                      onKeyPress={handleKeyPressed}
                      autoCorrect={false}
                    />
                  </Animated.View>
                )}
              />
            </View>
          </View>
        </HideKeyboard>
      </Gutter>
    </>
  );
};

export default TypeWriter;
