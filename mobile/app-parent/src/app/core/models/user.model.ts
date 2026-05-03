export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  enabled?: boolean;
  createdTimestamp?: number;
  roles: string[];
  nni?: string;
}
