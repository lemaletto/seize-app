import gql from 'graphql-tag';

const ADD_SOUNDTRACK = gql`
  mutation AddSoundtrack {
    addSoundtrack {
      id
      url
      userId
    }
  }
`;

const GET_SOUNDTRACK = gql`
  query GetSoundtrack($id: String!) {
    getSoundtrack(id: $id) {
      userId
      id
      url
      name
    }
  }
`;

const GET_SOUNDTRACKS_BY_OFFSET = gql`
  query GetSoundtracksByOffset($offset: Int!) {
    getSoundtracksByOffset(offset: $offset) {
      url
      userId
      id
      name
    }
  }
`;

export {ADD_SOUNDTRACK, GET_SOUNDTRACK, GET_SOUNDTRACKS_BY_OFFSET};
