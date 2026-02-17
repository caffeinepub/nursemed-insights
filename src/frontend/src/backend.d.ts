import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Category {
    id: bigint;
    name: string;
    createdAt: Time;
    slug: string;
    updatedAt: Time;
}
export interface Article {
    id: bigint;
    title: string;
    body: Array<string>;
    published: boolean;
    createdAt: Time;
    slug: string;
    tags: Array<string>;
    authorName: string;
    coverImage?: ExternalBlob;
    updatedAt: Time;
    excerpt: string;
    category: Category;
}
export interface SiteSettings {
    aboutPageContent: string;
    siteTitle: string;
    privacyPolicyContent: string;
    termsOfUseContent: string;
    donationsPageContent: string;
    adPlacements: AdPlacement;
    adsensePublisherId?: string;
    sponsorshipPageContent: string;
    medicalDisclaimerContent: string;
    contactPageContent: string;
}
export type Time = bigint;
export interface AffiliateResource {
    id: bigint;
    url: string;
    title: string;
    description: string;
    disclosure: string;
}
export interface AdPlacement {
    sidebar?: ExternalBlob;
    footer?: ExternalBlob;
    header?: ExternalBlob;
}
export interface UserProfile {
    name: string;
    email?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createAffiliateResource(title: string, url: string, description: string, disclosure: string): Promise<AffiliateResource>;
    createArticle(title: string, slug: string, coverImage: ExternalBlob | null, excerpt: string, body: Array<string>, tags: Array<string>, authorName: string, categoryId: bigint): Promise<Article>;
    createCategory(name: string, slug: string): Promise<Category>;
    deleteAffiliateResource(id: bigint): Promise<void>;
    deleteArticle(id: bigint): Promise<void>;
    deleteCategory(id: bigint): Promise<void>;
    getAffiliateResources(): Promise<Array<AffiliateResource>>;
    getAllArticles(): Promise<Array<Article>>;
    getArticleBySlug(slug: string): Promise<Article | null>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCategories(): Promise<Array<Category>>;
    getPublishedArticles(): Promise<Array<Article>>;
    getSiteSettings(): Promise<SiteSettings>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    initialize(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    publishArticle(id: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    unpublishArticle(id: bigint): Promise<void>;
    updateAffiliateResource(id: bigint, title: string, url: string, description: string, disclosure: string): Promise<AffiliateResource>;
    updateArticle(id: bigint, title: string, slug: string, coverImage: ExternalBlob | null, excerpt: string, body: Array<string>, tags: Array<string>, authorName: string, categoryId: bigint): Promise<Article>;
    updateCategory(id: bigint, name: string, slug: string): Promise<Category>;
    updateSiteSettings(siteTitle: string, adsensePublisherId: string | null, adPlacements: AdPlacement, sponsorshipPageContent: string, donationsPageContent: string, aboutPageContent: string, contactPageContent: string, privacyPolicyContent: string, termsOfUseContent: string, medicalDisclaimerContent: string): Promise<void>;
}
