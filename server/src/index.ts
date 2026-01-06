import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { readFileSync } from 'fs';
import { GraphQLScalarType, Kind } from 'graphql';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Read the schema file
const typeDefs = readFileSync(join(__dirname, 'schema.gql'), 'utf-8');

// Define custom scalars
const StudentIDScalar = new GraphQLScalarType({
  name: 'StudentID',
  description: 'Student ID scalar type (integer)',
  serialize(value: any) {
    return String(value);
  },
  parseValue(value: any) {
    return parseInt(value, 10);
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.INT || ast.kind === Kind.STRING) {
      return parseInt(ast.value, 10);
    }
    return null;
  },
});

const SchoolIDScalar = new GraphQLScalarType({
  name: 'SchoolID',
  description: 'School ID scalar type (integer)',
  serialize(value: any) {
    return String(value);
  },
  parseValue(value: any) {
    return parseInt(value, 10);
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.INT || ast.kind === Kind.STRING) {
      return parseInt(ast.value, 10);
    }
    return null;
  },
});

const CloudStorageFileURLScalar = new GraphQLScalarType({
  name: 'CloudStorageFileURL',
  description: 'Cloud storage file URL scalar type (string)',
  serialize(value: any) {
    return value;
  },
  parseValue(value: any) {
    return value;
  },
  parseLiteral(ast) {
    if (ast.kind === Kind.STRING) {
      return ast.value;
    }
    return null;
  },
});

// Hardcoded data matching response.json
const hardcodedData = {
  school: {
    id: '1',
    name: {
      ar: 'مدرسة العلم الحديث',
      en: 'Modern Science School',
    },
    image: '/school.png',
  },
  students: [
    {
      id: '201',
      name: {
        ar: 'سارة إبراهيم',
        en: 'Sara Ibrahim',
      },
      grade: '9',
      section: 'C',
      schoolName: {
        ar: 'مدرسة العلم الحديث',
        en: 'Modern Science School',
      },
      points: 2620,
      studentImage: '/avatar/avatar-01.png',
    },
    {
      id: '202',
      name: {
        ar: 'محمد عبدالله',
        en: 'Mohammed Abdullah',
      },
      grade: '12',
      section: 'A',
      schoolName: {
        ar: 'مدرسة العلم الحديث',
        en: 'Modern Science School',
      },
      points: 2410,
      studentImage: '/avatar/avatar-02.png',
    },
    {
      id: '101',
      name: {
        ar: 'أحمد محمد',
        en: 'Ahmed Mohammed',
      },
      grade: '10',
      section: 'A',
      schoolName: {
        ar: 'مدرسة النور الثانوية',
        en: 'Al-Noor High School',
      },
      points: 2450,
      studentImage: null,
    },
    {
      id: '102',
      name: {
        ar: 'فاطمة علي',
        en: 'Fatima Ali',
      },
      grade: '10',
      section: 'A',
      schoolName: {
        ar: 'مدرسة النور الثانوية',
        en: 'Al-Noor High School',
      },
      points: 2380,
      studentImage: '/avatar/avatar-04.png',
    },
    {
      id: '103',
      name: {
        ar: 'خالد حسن',
        en: 'Khaled Hassan',
      },
      grade: '11',
      section: 'B',
      schoolName: {
        ar: 'مدرسة النور الثانوية',
        en: 'Al-Noor High School',
      },
      points: 2150,
      studentImage: '/avatar/avatar-05.png',
    },
  ],
};

// Helper function to delay response
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Resolvers
const resolvers = {
  StudentID: StudentIDScalar,
  SchoolID: SchoolIDScalar,
  CloudStorageFileURL: CloudStorageFileURLScalar,
  Query: {
    studentsLeaderboard: async (_: any, { schoolId }: { schoolId: number }) => {
      // Simulate network delay
      await delay(2000);

      // Validate schoolId
      if (schoolId !== 1) {
        throw new Error('School not found');
      }

      // Return hardcoded data matching response.json
      // Note: The response.json includes students from multiple schools,
      // but we return it as-is to match the expected response
      return hardcodedData;
    },
  },
};

// Create Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start server
const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log(`🚀 Server ready at: ${url}`);
