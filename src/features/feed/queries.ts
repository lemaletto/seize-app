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
  query GetRecommendedProfile($limit: Int) {
    getRecommendedProfile(limit: $limit) {
      id
      artistName
      picture
      firstName
      lastName
    }
  }
`;

const GET_TOP_LIKED_LYRICS = gql`
  query GetTopLikedLyrics {
    getTopLikedLyrics {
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

export {GET_FEED, GET_RECOMMENDED_PROFILE, GET_TOP_LIKED_LYRICS};
