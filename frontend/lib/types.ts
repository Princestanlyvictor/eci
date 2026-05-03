export type CandidateStatus = "leading" | "won" | "lost" | "trailing";

export type ConstituencyItem = {
  id: string;
  name: string;
  state: string;
  total_votes: number;
  last_updated: string;
  leading_candidate: string | null;
  leading_party: string | null;
  leading_votes: number | null;
  leading_status: CandidateStatus | null;
};

export type DashboardData = {
  total_seats: number;
  won: number;
  leading: number;
  trailing: number;
  party_distribution: Record<string, number>;
  last_updated: string;
  constituencies: ConstituencyItem[];
};

export type Candidate = {
  _id: string;
  name: string;
  party: string;
  votes: number;
  status: CandidateStatus;
  constituency_id: string;
};

export type Constituency = {
  _id: string;
  name: string;
  state: string;
  total_votes: number;
  last_updated: string;
};

export type ConstituencyData = {
  constituency: Constituency;
  candidates: Candidate[];
};
