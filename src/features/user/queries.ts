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

export {GET_ME, GET_USER_BY_ID, GET_VERSION_GUARD};
