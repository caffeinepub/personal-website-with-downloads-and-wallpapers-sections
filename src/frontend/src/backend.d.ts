import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Download {
    id: bigint;
    url: string;
    title: string;
    createdAt: Time;
    description: string;
}
export type Time = bigint;
export interface Wallpaper {
    id: bigint;
    url: string;
    title: string;
    createdAt: Time;
    description: string;
}
export interface backendInterface {
    findDownloadById(id: bigint): Promise<Download>;
    findWallpapersById(id: bigint): Promise<Wallpaper>;
    getAllDownloads(): Promise<Array<Download>>;
    getNewestWallpapers(): Promise<Array<Wallpaper>>;
    getOldestDownloads(): Promise<Array<Download>>;
    getWallpapers(): Promise<Array<Wallpaper>>;
}
