import gql from 'graphql-tag';
import {UserFragment} from '../../generated';

const GET_ME = gql`
  query GetMe {
    getMe {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

const GET_USER_BY_LYRICS_ID = gql`
  query GetUserByLyricsId($lyricsId: String!) {
    getUserByLyricsId(lyricsId: $lyricsId) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

const GET_USER_BY_ID = gql`
  query GetUserById($userId: String!) {
    getUserById(userId: $userId) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

export {GET_ME, GET_USER_BY_LYRICS_ID, GET_USER_BY_ID};
