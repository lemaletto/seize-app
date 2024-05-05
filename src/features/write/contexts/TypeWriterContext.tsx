import React, {
  ReactNode,
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';
import {sampleLyrics} from '../../../mock/data';
import {
  CreateLyricsInput,
  Draft,
  TextInput as GQLTextInput,
} from '../../../generated';

export type CreateLyrics = CreateLyricsInput & {id?: string};

type ContextProps = {
  currentStep: number;
  nextStep: () => void;
  previousStep: () => void;
  reset: (overrideData?: CreateLyricsInput | Draft) => void;
  lyricsInput: CreateLyrics;
  setCurrentLyricsInput: (
    key: keyof CreateLyrics,
    value: string | number | GQLTextInput[] | string[],
  ) => void;
};

const TypeWriterContext = createContext<ContextProps>({
  currentStep: 0,
  lyricsInput: {
    picture: '',
    text: [],
    title: '',
    hashtags: [],
  },
  nextStep: () => {},
  previousStep: () => {},
  setCurrentLyricsInput: () => {},
  reset: () => {},
});

const TypeWriterContextProvider = ({children}: {children: ReactNode}) => {
  const DEFAULT_DATA: CreateLyrics | Draft = {
    picture:
      'https://seize-content.s3.eu-west-3.amazonaws.com/DEFAULT_TYPEWRITER.jpeg',
    text: sampleLyrics,
    title: '',
    hashtags: [],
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

  const reset = (overrideDate?: CreateLyrics | Draft) => {
    setLyricsInput(
      (overrideDate as CreateLyrics) || (DEFAULT_DATA as CreateLyrics),
    );
  };

  const setCurrentLyricsInput = (
    key: keyof CreateLyrics,
    value: string | number | GQLTextInput[] | string[],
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
      reset,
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
