import gql from 'graphql-tag';
import {LyricsFragment, UserFragment} from '../../generated';

const GET_ALL_LYRICS_BY_USERID = gql`
  query GetAllLyricsByUserId($userId: String!) {
    getAllLyricsByUserId(userId: $userId) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

const GET_LYRICS_BY_ID = gql`
  query GetLyrics($lyricsId: String!) {
    getLyrics(lyricsId: $lyricsId) {
      lyrics {
        ...LyricsFragment
      }
      user {
        ...UserFragment
      }
    }
  }
  ${LyricsFragment}
  ${UserFragment}
`;

const GET_LIKED_LYRICS_BY_USERID = gql`
  query GetLikedLyricsByUserId($userId: String!) {
    getLikedLyricsByUserId(userId: $userId) {
      ...LyricsFragment
    }
  }
  ${LyricsFragment}
`;

export {GET_ALL_LYRICS_BY_USERID, GET_LYRICS_BY_ID, GET_LIKED_LYRICS_BY_USERID};
