import gql from 'graphql-tag';

const SEARCH = gql`
  query Search($term: String!) {
    search(term: $term) {
      lyricsResult {
        user {
          artistName
        }
        lyrics {
          id
          title
          picture
          categories
          text {
            line
            index
          }
        }
      }
      users {
        id
        firstName
        lastName
        picture
        artistName
        points
      }
    }
  }
`;

export {SEARCH};
