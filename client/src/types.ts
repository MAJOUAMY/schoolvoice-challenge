export type LocalizedName = {
  ar: string;
  en: string;
};

export type School = {
  id: string;
  name: LocalizedName;
  image: string | null;
};

export type LeaderboardStudentEntry = {
  id: string;
  name: LocalizedName;
  grade: string;
  section: string;
  schoolName: LocalizedName;
  points: number;
  studentImage: string | null;
};

export type SchoolScopedLeaderboardData = {
  school: School;
  students: LeaderboardStudentEntry[];
};

export type LeaderboardQueryResponse = {
  studentsLeaderboard: SchoolScopedLeaderboardData;
};
