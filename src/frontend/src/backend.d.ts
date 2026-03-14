import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Donor {
    id: bigint;
    bloodType: BloodType;
    city: string;
    name: string;
    phoneNumber: string;
}
export enum BloodType {
    aNegative = "aNegative",
    oPositive = "oPositive",
    abPositive = "abPositive",
    bPositive = "bPositive",
    aPositive = "aPositive",
    oNegative = "oNegative",
    abNegative = "abNegative",
    bNegative = "bNegative"
}
export interface backendInterface {
    getAllDonors(): Promise<Array<Donor>>;
    getDonorById(id: bigint): Promise<Donor>;
    getDonorsByBloodType(bloodType: BloodType): Promise<Array<Donor>>;
    registerDonor(name: string, bloodType: BloodType, phoneNumber: string, city: string): Promise<void>;
}
