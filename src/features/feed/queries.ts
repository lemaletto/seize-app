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

const GET_TOP_LIKED_LYRICS = gql`
  query GetTopLikedLyrics {
    getTopLikedLyrics {
      id
      userId
      title
      text {
        id
        index
        line
        likeCount
        meaning {
          id
          description
          userId
        }
      }
      picture
      likes
      dislikes
      comments {
        id
        userId
        comment
        likes
        createdAt
      }
      shares
      createdAt
      categories
      score
      viewedCount
      soundtrack
      restricted
      hashtags
      locale
    }
  }
`;

export {GET_FEED, GET_RECOMMENDED_PROFILE, GET_TOP_LIKED_LYRICS};
