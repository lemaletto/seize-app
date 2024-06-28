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
  query GetSoundtrack($soundtrackId: String!) {
    getSoundtrack(soundtrackId: $soundtrackId) {
      userId
      id
      url
    }
  }
`;

const GET_SOUNDTRACKS_BY_OFFSET = gql`
  query GetSoundtracksByOffset($offset: Int!) {
    getSoundtracksByOffset(offset: $offset) {
      url
      userId
      id
    }
  }
`;

export {ADD_SOUNDTRACK, GET_SOUNDTRACK, GET_SOUNDTRACKS_BY_OFFSET};
