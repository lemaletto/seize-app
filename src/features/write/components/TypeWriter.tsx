import React, {useCallback, useRef} from 'react';
import {TextInput} from 'react-native';
import {FlatList} from 'react-native-gesture-handler';
import DocumentPicker from '@react-native-documents/picker';
import {View} from 'react-native';
import Animated, {FadeIn, FadeOut} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Text, HideKeyboard} from '@theme/components';
import {useSound, useToast} from '@context';
import {ActionSelectionType} from './WriteMachineActionSheet';
import {useDraft, useTypeWriter} from '../hooks';
import {useTypeWriterContext} from '../contexts';
import {generateRandomImage, getImageFromGallery} from '../utils';
import {useMe} from '@hooks';
import {DraftActionSheet} from './DraftActionSheet';
import {SoundtrackActionSheet} from './SoundtrackActionSheet';
import {CreateLyricsInput, Draft} from '@generated';

type Props = {};
export const TypeWriter = ({}: Props) => {
  const {lyricsInput, setCurrentLyricsInput, nextStep, reset} =
    useTypeWriterContext();
  const {
    editLine,
    handleKeyPressed,
    nextLine,
    selectLine,
    setTextLines,
    textLines,
    refs,
  } = useTypeWriter({lyricsInputText: lyricsInput.text});

  const {
    duration,
    soundtrack,
    position,
    isPlaying,
    setSoundtrack,
    resetTrack,
    playPause,
    removeTrack,
  } = useSound();

  const {addDraftLoading, saveOrUpdateDraft, updateDraftLoading} = useDraft({
    lyricsInput,
    setCurrentLyricsInput,
    textLines,
  });

  const {display} = useToast();
  const {me} = useMe();

  const {bottom: bottomInset, top: topInset} = useSafeAreaInsets();

  const complete = async (): Promise<void> => {
    try {
      setCurrentLyricsInput('text', textLines);
      nextStep();
    } catch (error) {
      display('error', 'An Error Occured', 'Please try later');
    }
  };

  const changeTitle = (text: string) => {
    setCurrentLyricsInput('title', text);
  };

  const handleActions = async (type: ActionSelectionType) => {
    switch (type) {
      case 'draft':
        await new Promise(() => setTimeout(() => {}, 750));
        // openDraftActionSheet();
        return;
      case 'image':
        const imageFromLib = await getImageFromGallery();
        if (imageFromLib) {
          setCurrentLyricsInput('picture', imageFromLib);
        }
        break;
      case 'randomImage':
        const imageGenerated = await generateRandomImage();
        if (imageGenerated) {
          setCurrentLyricsInput('picture', imageGenerated || '');
        }
        break;
      default:
        break;
    }
  };

  const selectDraft = (draft: Draft) => {
    setTextLines(draft.text);
    reset(draft as unknown as CreateLyricsInput);
  };

  // const openDraftActionSheet = () => {
  //   showActionSheet(
  //     draftActionSheetRef.current,
  //     <DraftActionSheet onSelectDraft={selectDraft} />,
  //   );
  // };

  // const openSoundtrackActionSheet = async () => {
  //   if (isPlaying) {
  //     await removeTrack();
  //     setSoundtrack(null);
  //   }
  //   showActionSheet(
  //     soundtrackActionSheetRef.current,
  //     <SoundtrackActionSheet onOpenMusicDocument={handleDocumentSelection} />,
  //     () => {},
  //     {height: ['70%']},
  //   );
  // };

  const getSavedDisabledState = () => {
    return (
      !!!lyricsInput.title ||
      addDraftLoading ||
      updateDraftLoading ||
      textLines.length === 0 ||
      textLines[0].line === ''
    );
  };

  const onSaveOrUpdateDraft = async () => {
    await saveOrUpdateDraft(!!lyricsInput.id);
  };

  const format = (seconds: number) => {
    let mins = (seconds / 60).toString().padStart(2, '0');

    const minFormat = mins.split('.') ? mins.split('.')[0] : '1';
    let secs = (Math.trunc(seconds) % 60).toString().padStart(2, '0');
    return `${minFormat}:${secs}`;
  };

  const handleRemoveTrack = async () => {
    await removeTrack();
    setSoundtrack('');
  };

  const renderHeader = () => {
    return (
      <View style={{marginTop: 0, gap: 12}}>
        {/* <Button
            disabled={addDraftLoading || updateDraftLoading}
            onPress={openSoundtrackActionSheet}
            className="w-10"
          />
          <Button
            disabled={getSavedDisabledState()}
            onPress={complete}
            className="w-10"
          />
          <Button
            disabled={getSavedDisabledState()}
            onPress={onSaveOrUpdateDraft}
            loading={addDraftLoading || updateDraftLoading}
            className="w-10"
          /> */}
        {/* // todo - save draft + complete + open soundtrack ac */}
        {/* <Button
            variant="quiet"
            onPress={openCTA}
            className="w-10 bg-red-300"
          /> */}

        <View className="items-center">
          <Text className="text-2xl text-center text-white">
            {me.artistName}
          </Text>
        </View>

        <View className="my-6">
          <TextInput
            multiline
            className="text-xl text-white font-primary font-semibold"
            cursorColor="#fff"
            selectionColor="#fff"
            // ? ai help to create lyrics
            placeholder="Title"
            returnKeyType="next"
            placeholderTextColor="#a5b5bd"
          />
        </View>
      </View>
    );
  };

  return (
    <HideKeyboard>
      <View style={{gap: 12}} className="flex-1">
        <View className="flex-1">
          <FlatList
            showsVerticalScrollIndicator={false}
            scrollEnabled
            ListHeaderComponent={renderHeader()}
            data={textLines}
            keyExtractor={(_, index) => `${index}`}
            renderItem={({item: lineItem}) => (
              <Animated.View entering={FadeIn} exiting={FadeOut}>
                <TextInput
                  className="bg-transparent text-base text-white py-2 font-primary font-medium"
                  ref={refs[lineItem.index]}
                  onFocus={() => selectLine(lineItem.index)}
                  onChangeText={line => {
                    editLine(line, lineItem.index);
                  }}
                  cursorColor="#fff"
                  selectionColor="#fff"
                  // ? ai help to create lyrics
                  placeholder="First things first"
                  returnKeyType="next"
                  onSubmitEditing={nextLine}
                  value={lineItem.line}
                  placeholderTextColor="#a5b5bd"
                  onKeyPress={handleKeyPressed}
                />
              </Animated.View>
            )}
          />
        </View>
      </View>
    </HideKeyboard>
  );
};
