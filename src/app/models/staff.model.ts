import { Shift } from "./shift.model";

export interface Staff{
    id: string;
    name: string;
    email: string;
    designation: string;
    shifts: Shift[];
}