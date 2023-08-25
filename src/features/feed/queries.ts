import gql from 'graphql-tag';
import {LyricsFragment, UserFragment} from '../../generated';

const GET_FEED = gql`
  query GetFeed($limit: Int) {
    getFeed(limit: $limit) {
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

export {GET_FEED};
