import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface MemoryNote {
    id: bigint;
    title: string;
    content: string;
    createdAt: bigint;
}
export interface Medicine {
    id: bigint;
    dosage: string;
    name: string;
    lastTaken?: bigint;
    frequency: string;
}
export interface Reminder {
    id: bigint;
    title: string;
    time: string;
    isDone: boolean;
}
export interface UserProfile {
    name: string;
}
export interface EmergencyContact {
    id: bigint;
    relationship: string;
    name: string;
    phone: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addEmergencyContact(name: string, relationship: string, phone: string): Promise<bigint>;
    addMedicine(name: string, dosage: string, frequency: string): Promise<bigint>;
    addMemoryNote(title: string, content: string): Promise<bigint>;
    addReminder(title: string, time: string): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteEmergencyContact(id: bigint): Promise<void>;
    deleteMemoryNote(id: bigint): Promise<void>;
    getAllEmergencyContacts(): Promise<Array<EmergencyContact>>;
    getAllMedicines(): Promise<Array<Medicine>>;
    getAllMemoryNotes(): Promise<Array<MemoryNote>>;
    getAllReminders(): Promise<Array<Reminder>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    markMedicineTaken(id: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleReminderDone(id: bigint): Promise<void>;
}
