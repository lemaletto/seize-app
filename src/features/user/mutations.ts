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

const RESET_PASSWORD = gql`
  mutation ResetPassword($userId: String!) {
    resetPassword(userId: $userId)
  }
`;

const CHANGE_PASSWORD = gql`
  mutation ChangePassword($changePasswordInput: ChangePasswordInput!) {
    changePassword(changePasswordInput: $changePasswordInput)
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

const UPDATE_DRAFT = gql`
  mutation UpdateDraft($lyrics: UpdateDraftInput!) {
    updateDraft(lyrics: $lyrics) {
      ...UserFragment
    }
  }
  ${UserFragment}
`;

const DELETE_DRAFT = gql`
  mutation DeleteDraft($draftId: String!) {
    deleteDraft(draftId: $draftId) {
      drafts {
        id
        picture
        createdAt
        soundtrack
        title
        text {
          index
          line
        }
      }
    }
  }
`;

export {
  //AUTH
  SIGN_IN,
  SIGN_UP,
  RESET_PASSWORD,
  CHANGE_PASSWORD,
  // USER
  UPDATE_USER,
  DELETE_USER,
  SUBSCRIBE,
  ADD_DRAFT,
  DELETE_DRAFT,
  UPDATE_DRAFT,
};
