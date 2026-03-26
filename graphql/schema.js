import { buildSchema } from 'graphql';

export const schema = buildSchema(`
  type Coder {
    _id: ID!
    username: String!
    email: String!
    role: String!
    verified: Boolean!
    score: Float!
    solved: [String]
  }

  type Manager {
    _id: ID!
    username: String!
    email: String!
    role: String!
    verified: Boolean!
  }

  type CodeText {
    language: String!
    text: String!
  }

  type CodeInputs {
    name: String!
    type: String!
  }

  type Code {
    functionName: String!
    codeText: [CodeText]
    inputs: [CodeInputs]
  }

  type TestsInput {
    name: String!
    value: Float!
  }

  type Tests {
    weight: Float!
    inputs: [TestsInput]
    output: Float!
  }

  type Challenge {
    _id: ID!
    managerId: Manager
    score: Float!
    title: String!
    category: String!
    description: String!
    level: String!
    code: Code
    test: [Tests]
    status: String
    solutionRate: Float
  }

  type Submission {
    _id: ID!
    coderId: Coder
    challengeId: Challenge
    lang: String!
    code: String!
    passed: Boolean!
    score: Float!
    createdAt: String
    updatedAt: String
  }

  type Query {
    getAllChallenges(category: String): [Challenge]
    getChallengeById(id: ID!): Challenge
    getAllCategories: [String]
  }
`);
