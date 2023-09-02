import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';
import {imgs} from '../../../theme/image';
import {sampleLyrics} from '../../../mock/data';
import {CreateLyricsInput, TextInput as GQLTextInput} from '../../../generated';

type ContextProps = {
  currentStep: number;
  nextStep: () => void;
  previousStep: () => void;
  lyricsInput: CreateLyricsInput;
  setCurrentLyricsInput: (
    key: keyof CreateLyricsInput,
    value: string | number | GQLTextInput[],
  ) => void;
};

const TypeWriterContext = createContext<ContextProps>({
  currentStep: 0,
  lyricsInput: {
    picture: '',
    text: [],
    title: '',
  },
  nextStep: () => {},
  previousStep: () => {},
  setCurrentLyricsInput: () => {},
});

const TypeWriterContextProvider = ({children}: {children: ReactNode}) => {
  const DEFAULT_DATA: CreateLyricsInput = {
    // todo - to be changed
    picture:
      'https://images.unsplash.com/photo-1647172084699-02ec43fa44a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3000&q=80',
    text: sampleLyrics,
    title: 'Sound of the silence',
  };

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [lyricsInput, setLyricsInput] =
    useState<CreateLyricsInput>(DEFAULT_DATA);

  const nextStep = () => {
    setCurrentStep(prev => ++prev);
  };

  const previousStep = () => {
    setCurrentStep(prev => --prev);
  };

  const setCurrentLyricsInput = (
    key: keyof CreateLyricsInput,
    value: string | number | GQLTextInput[],
  ) => {
    setLyricsInput(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const value = useMemo(
    () => ({
      currentStep,
      previousStep,
      nextStep,
      lyricsInput,
      setCurrentLyricsInput,
    }),
    [lyricsInput, currentStep],
  );

  return (
    <TypeWriterContext.Provider value={value}>
      {children}
    </TypeWriterContext.Provider>
  );
};

export default TypeWriterContextProvider;

export const useTypeWriterContext = () => useContext(TypeWriterContext);
