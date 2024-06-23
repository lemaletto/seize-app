import gql from 'graphql-tag';
import {LyricsFragment, UserFragment} from '../../generated';

const GET_FEED = gql`
  query GetFeed($offset: Int!) {
    getFeed(offset: $offset) {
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
  query GetRecommendedProfile($offset: Int!) {
    getRecommendedProfile(offset: $offset) {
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
