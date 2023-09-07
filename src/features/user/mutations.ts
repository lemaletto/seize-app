import gql from 'graphql-tag';
import {UserFragment} from '../../generated';

const SIGN_IN = gql`
  mutation Mutation($password: String!, $name: String!) {
    signIn(password: $password, name: $name) {
      token
    }
  }
`;

const SIGN_UP = gql`
  mutation SignUp($signUpInput: SignUpInput!) {
    signUp(signUpInput: $signUpInput) {
      token
    }
  }
`;

const UPDATE_USER = gql`
  mutation UpdateUser($args: UpdateUserInput) {
    updateUser(args: $args) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

const DELETE_USER = gql`
  mutation DeleteUser {
    deleteUser
  }
`;

const SUBSCRIBE = gql`
  mutation Subscribe($userId: String!) {
    subscribe(userId: $userId) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

const ADD_DRAFT = gql`
  mutation AddDraft($lyrics: AddDraftInput!) {
    addDraft(lyrics: $lyrics) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

export {UPDATE_USER, SIGN_IN, SIGN_UP, DELETE_USER, SUBSCRIBE, ADD_DRAFT};
