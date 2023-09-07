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

const GET_RECOMMENDED_PROFILE = gql`
  query GetRecommendedProfile {
    getRecommendedProfile {
      id
      artistName
      picture
      firstName
      lastName
    }
  }
`;

export {GET_FEED, GET_RECOMMENDED_PROFILE};
