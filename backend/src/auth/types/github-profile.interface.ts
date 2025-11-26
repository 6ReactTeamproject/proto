export interface GitHubProfile {
  id: number;
  username: string;
  displayName?: string;
  emails?: Array<{ value: string }>;
  photos?: Array<{ value: string }>;
}

