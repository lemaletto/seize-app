import gql from 'graphql-tag';

const SEARCH = gql`
  query Search($term: String!) {
    search(term: $term) {
      users {
        id
        firstName
        lastName
        picture
        artistName
        points
      }
      lyrics {
        text {
          line
        }
        userId
        title
        id
        picture
        likes
        dislikes
        categories
      }
    }
  }
`;

export {SEARCH};
