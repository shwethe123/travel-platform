// src/app/api/graphql/route.ts
import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { NextRequest } from 'next/server';
import prisma from '@/lib/prisma';

export interface MyContext {
    prisma: typeof prisma;
  }

// 1. Type Definitions (Schema)
// Client က ဘယ်လို data မျိုး တောင်းလို့ရမလဲဆိုတာကို သတ်မှတ်ပေးတဲ့ "စာချုပ်" ပါ။
const typeDefs = `#graphql
  # Data Types
  # Prisma Model တွေနဲ့ ဆင်တူတဲ့ GraphQL Type တွေကို ကြေငြာပါတယ်

  type Job {
    id: ID!
    title: String!
    companyName: String!
    location: String!
    type: String!
    description: String!
    salary: String
    createdAt: String!
    postedBy: User # Job နဲ့ User ကြားက ဆက်နွယ်မှုကို ဒီမှာ ကြေငြာပါတယ်
  }

  type User {
    id: ID!
    name: String
    email: String
    image: String
    jobsPosted: [Job] # User နဲ့ Job ကြားက ဆက်နွယ်မှု
  }

  # --- Queries ---
  # "Query" type က Frontend ကနေ data "ဖတ်ဖို့" (Read) အတွက် သုံးတဲ့ entry point ပါ။

  type Query {
    # Test Query
    hello(name: String): String!

    # Job Queries
    jobs: [Job!]!             # Job အားလုံးကို ပြန်ပေးမယ်
    job(id: ID!): Job         # ID နဲ့ တိုက်ဆိုင်တဲ့ Job တစ်ခုကို ပြန်ပေးမယ်

    # User Queries
    users: [User!]!
  }
`;

// 2. Resolvers
// typeDefs မှာ သတ်မှတ်ထားတဲ့ Query တစ်ခုချင်းစီအတွက် "ဘယ်လိုအလုပ်လုပ်ရမလဲ" ဆိုတဲ့ logic တွေပါ။
const resolvers = {
  Query: {
    hello: (_: any, { name }: { name?: string }) => `Hello ${name || 'World'}!`,
    
    jobs: async (parent: any, args: any, context: MyContext) => {
        return await context.prisma.job.findMany();
    },
    job: async (parent: any, args: any, context: MyContext) => {
        return await context.prisma.job.findUnique({
            where: { id: args.id },
        });
    },
    users: async (parent: any, args: any, context: MyContext) => {
        return await context.prisma.user.findMany();
    },
  },

    Job: {
        // When a 'Job' is requested, this resolves the 'postedBy' field
        postedBy: async (parent: { postedById?: string }, args: any, context: MyContext) => {
        if (!parent.postedById) return null;
        return await context.prisma.user.findUnique({
            where: { id: parent.postedById },
        });
        },
    },

    User: {
    // When a 'User' is requested, this resolves the 'jobsPosted' field
        jobsPosted: async (parent: { id: string }, args: any, context: MyContext) => {
            return await context.prisma.job.findMany({
                where: { postedById: parent.id },
                });
            },
        },
};

// 3. Apollo Server Instance
// typeDefs နဲ့ resolvers တွေကိုပေါင်းပြီး server တစ်ခုတည်ဆောက်လိုက်ပါတယ်။
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// 4. Next.js Handler
// Server ကို Next.js App Router နဲ့ ချိတ်ဆက်ပေးလိုက်ပါတယ်။
const handler = startServerAndCreateNextHandler<NextRequest, MyContext>(server, {
    context: async (req) => ({ prisma }),
});

// GET and POST requests တွေကို ဒီ handler ကနေပဲ လက်ခံပါမယ်။
export { handler as GET, handler as POST };