// src/lib/useJobsQuery.ts
import { gql, useQuery } from '@apollo/client';

const GET_JOBS_QUERY = gql`
  query GetJobs {
    jobs {
      id
      title
      companyName
      location
      type
      salary
    }
  }
`;

interface Job {
  id: string;
  title: string;
  companyName: string;
  location: string;
  type: string;
  salary: string;
}

interface JobsData {
  jobs: Job[];
}

export function useJobsQuery() {
  return useQuery<JobsData>(GET_JOBS_QUERY);
}
