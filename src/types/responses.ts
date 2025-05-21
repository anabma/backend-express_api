import { IUser } from "./models";

export interface SeatResponse {
    id: string | null;
    organizationId: string | null;
    userId: string | null;
    user: IUser | null;
}

export interface participationResponse {
    projectName: string;
    id: number;
    accessLink: string;
    projectId: number;
    firstAccess: string | null;
    firstCompleted: string | null;
}
