export class User {
  id: number;
  username: string;
  email: string;
  password: string;
  roles?: string[];
  createdAt: Date;
  updatedAt: Date;
}
