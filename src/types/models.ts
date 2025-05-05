export type Role = "USER" | "ADMIN" | "SUPERADMIN";

export interface Profile {
  name: string,
  given_name: string,
  family_name: string,
  email: string,
  email_verified: boolean,
  id: string,
}

export interface SerializeUser extends Express.User  {
  id?: string,
  email?: string,
  firstName?: string,
  lastName?: string,
}

export interface Course {
  id: string;
  name: string;
  description: string;
  learnifierId: string;
  format?: "THREE" | "FIVE" | "SEVEN" | "NINE" | "ELEVEN";
}

export interface InvitationCode {
  id: string;
  email: string;
  code: string;
  organizationId: string;
  userRole: Role; // 'USER' | 'ADMIN' | 'SUPERADMIN' 
  
}

export interface Organization {
  id: string;
  name: string;
  ownerId: string;
  owner: User;
  users: User[];
  courses: OrgCourse[];
  seats: Seat[];
  profile?: OrgProfile;
  subscription?: Subscription;
  InvitationCode: InvitationCode[];
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
  organizationId?: string;
  organization?: Organization;
  orgCourseId?: string;
  orgCourse?: OrgCourse;
  Seat: Seat[];
  ownedOrganizations: Organization[];
  // teams: string[];
}

export interface OrgCourse {
  id: string;
  introText: string;
  courseId: string;
  course: Course;
  assignedUsers: User[];
  organizationId?: string;
  Organization?: Organization;
}

export interface Seat {
  id: string;
  userId: string;
  user: User;
  organizationId?: string;
  Organization?: Organization;
}

export interface Subscription {
  id: string;
  paymentInfo: string;
  seatLimit: number;
  organizationId: string;
  organization: object;
}

export interface OrgProfile {
  id: string;
  logo: string;
  colors: string;
  introText: string;
  organizationId: string;
  organization: Organization;
}
