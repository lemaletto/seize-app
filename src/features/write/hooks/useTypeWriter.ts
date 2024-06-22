import React, {RefObject, useEffect, useState} from 'react';
import {
  TextInput,
  NativeSyntheticEvent,
  TextInputSubmitEditingEventData,
  TextInputKeyPressEventData,
} from 'react-native';
import {TextInput as GQLTextInput} from '../../../generated';

type Props = {
  lyricsInputText: GQLTextInput[];
};
const useTypeWriter = ({lyricsInputText}: Props) => {
  const [textLines, setTextLines] = useState<GQLTextInput[]>(lyricsInputText);
  const [refs, setRefs] = useState<RefObject<TextInput>[]>([]);
  // to avoid creating unused ref when editing
  const [canCreateRefs, setCanCreateRefs] = useState<boolean>(true);
  const [canMoveCursor, setCanMoveCursor] = useState<
    'prev' | 'next' | undefined
  >(undefined);

  const [focusedLineIndex, setFocusedLineIndex] = useState<number>(
    lyricsInputText[0].index,
  );

  const getElementByIndex = (index: number) => {
    return refs[index]?.current;
  };

  const nextLine = (
    e: NativeSyntheticEvent<TextInputSubmitEditingEventData>,
  ) => {
    e.preventDefault();
    // add line each enter pressed
    const copyLines = [...textLines];
    // insert line - index not updated
    copyLines.splice(focusedLineIndex + 1, 0, {
      line: '',
      index: focusedLineIndex,
    });
    // recalculate index
    const updatedTextLines = copyLines.map(({line}, index) => ({line, index}));
    setTextLines(updatedTextLines);

    // change focus on the next line
    setFocusedLineIndex(prev => prev++);

    setCanCreateRefs(true);

    setCanMoveCursor('next');
    // manually focus on the next line using refs
    const element = getElementByIndex(focusedLineIndex + 1);
    if (!element) return;
    element.focus();
  };

  const removeLine = () => {
    if (
      !textLines[focusedLineIndex] ||
      textLines.length <= 1 ||
      textLines[focusedLineIndex].line.length !== 0
    )
      return;
    const filteredTextLines = textLines.filter(
      ({index}) => focusedLineIndex !== index,
    );
    const newLines = filteredTextLines.map((item, index) => {
      return {
        ...item,
        index: index,
      };
    });
    setTextLines(newLines);
    setFocusedLineIndex(prev => prev--);
    setCanCreateRefs(true);

    setCanMoveCursor('prev');
  };

  const handleKeyPressed = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
  ) => {
    switch (e.nativeEvent.key) {
      case 'Backspace':
        return removeLine();
      default:
        return;
    }
  };

  const editLine = (line: string, index: number) => {
    setCanCreateRefs(false);
    setFocusedLineIndex(index);
    const updatedLines = [...textLines];
    updatedLines[index] = {...updatedLines[index], line};
    setTextLines(updatedLines);
  };

  const handleCopyPaste = (lines: string[]) => {
    // todo - here
  };

  const selectLine = (index: number) => {
    setFocusedLineIndex(index);
  };

  useEffect(() => {
    if (!canCreateRefs) return;
    const refsCreatedArray = Array.from(textLines).map(() =>
      React.createRef<TextInput>(),
    );
    setRefs(refsCreatedArray);
  }, [textLines, canCreateRefs]);

  useEffect(() => {
    if (canMoveCursor) {
      setCanMoveCursor(undefined);
      const element = getElementByIndex(
        canMoveCursor === 'prev' ? focusedLineIndex - 1 : focusedLineIndex + 1,
      );
      if (!element) return;
      element.focus();
    }
  }, [refs]);

  return {
    nextLine,
    selectLine,
    editLine,
    handleKeyPressed,
    refs,
    textLines,
    setTextLines,
    handleCopyPaste,
  };
};

export default useTypeWriter;
