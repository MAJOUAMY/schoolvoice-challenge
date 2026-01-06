import { gql } from '@apollo/client';

export const GET_LEADERBOARD = gql`
  query GetLeaderboard($schoolId: SchoolID!) {
    studentsLeaderboard(schoolId: $schoolId) {
      school {
        id
        name {
          ar
          en
        }
        image
      }
      students {
        id
        name {
          ar
          en
        }
        grade
        section
        schoolName {
          ar
          en
        }
        points
        studentImage
      }
    }
  }
`;
