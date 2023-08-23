import {SectionsType} from '../types';

export enum PROFILE_SECTIONS_DISPLAYED {
  Lyrics = 'lyrics',
  Interpretations = 'interpretations',
}

export const PROFILE_SECTIONS = [
  {
    title: 'Lyrics',
    contentDisplayed: 'lyrics',
    isActive: true,
  },
  {
    title: 'Interpretations',
    contentDisplayed: 'interpretations',
    isActive: false,
  },
] as SectionsType[];
