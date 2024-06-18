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

const ADD_COMMENT = gql`
  mutation AddComment($commentInput: CommentInput!) {
    addComment(commentInput: $commentInput) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const ADD_MEANING = gql`
  mutation AddMeaning(
    $lyricsId: String!
    $lineIndex: Int!
    $description: String!
  ) {
    addMeaning(
      lyricsId: $lyricsId
      lineIndex: $lineIndex
      description: $description
    ) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const ACCEPT_MEANING = gql`
  mutation AcceptMeaning(
    $lyricsId: String!
    $accepted: Boolean!
    $lineIndex: Int
  ) {
    acceptMeaning(
      lyricsId: $lyricsId
      accepted: $accepted
      lineIndex: $lineIndex
    ) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const REPORT_LYRICS = gql`
  mutation ReportLyrics($lyricsId: String!) {
    reportLyrics(lyricsId: $lyricsId)
  }
`;

export {
  LIKE,
  DISLIKE,
  INCREASE_VIEW_COUNT,
  CREATE_LYRICS,
  DELETE_LYRICS,
  ADD_COMMENT,
  ADD_MEANING,
  ACCEPT_MEANING,
  REPORT_LYRICS,
};
