import gql from 'graphql-tag';
import {LyricsFragment} from '../../generated';

const LIKE = gql`
  mutation Like($lyricsId: String!) {
    like(lyricsId: $lyricsId) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const DISLIKE = gql`
  mutation Dislike($lyricsId: String!) {
    dislike(lyricsId: $lyricsId) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const INCREASE_VIEW_COUNT = gql`
  mutation IncreaseViewCount($lyricsId: String!) {
    increaseViewCount(lyricsId: $lyricsId) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const CREATE_LYRICS = gql`
  mutation CreateLyrics($lyrics: CreateLyricsInput) {
    createLyrics(lyrics: $lyrics) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const DELETE_LYRICS = gql`
  mutation DeleteLyrics($lyricsId: String!) {
    deleteLyrics(lyricsId: $lyricsId)
  }
`;

export {LIKE, DISLIKE, INCREASE_VIEW_COUNT, CREATE_LYRICS, DELETE_LYRICS};
