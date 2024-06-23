import gql from 'graphql-tag';
import {LyricsFragment, UserFragment} from '../../generated';

const GET_ME = gql`
  query GetMe {
    getMe {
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

const GET_VERSION_GUARD = gql`
  query GetVersionGuard($version: String!) {
    getVersionGuard(version: $version)
  }
`;

const GET_PROFILE_BY_USER_ID = gql`
  query GetProfileByUserId($userId: String!, $offset: Int!) {
    getProfileByUserId(userId: $userId, offset: $offset) {
      lyrics {
        ...LyricsFragment
      }
      user {
        ...UserFragment
      }
    }
  }
  ${UserFragment}
  ${LyricsFragment}
`;

const GET_MY_PROFILE = gql`
  query GetMyProfile($userId: String!, $offset: Int!) {
    getProfileByUserId(userId: $userId, offset: $offset) {
      lyrics {
        ...LyricsFragment
      }
    }
  }
  ${LyricsFragment}
`;

export {
  GET_MY_PROFILE,
  GET_ME,
  GET_USER_BY_ID,
  GET_VERSION_GUARD,
  GET_PROFILE_BY_USER_ID,
};
