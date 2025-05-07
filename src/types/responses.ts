import { IUser } from "./models";

export interface SeatResponse {
    id: string | null;
    organizationId: string | null;
    userId: string | null;
    user: IUser | null;
}