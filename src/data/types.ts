/**
 * CropWise AI — domain model.
 *
 * These types mirror the intended database schema one-to-one, so the local
 * prototype store can be swapped for Lovable Cloud tables without touching UI:
 *
 *  users, farms, crops, crop_scans, tasks, expenses, notifications,
 *  weather_snapshots, recommendations, community_alerts, premium_status,
 *  diary_entries, market_prices, community_posts
 */

export type ID = string;

export type Severity = "healthy" | "mild" | "moderate" | "severe";
export type Priority = "high" | "medium" | "low";
export type RiskLevel = "low" | "medium" | "high";

/* users */
export interface User {
  id: ID;
  name: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  language: "hi" | "en";
  avatarLabel: string;
  createdAt: string;
}

/* farms */
export interface Farm {
  id: ID;
  userId: ID;
  name: string;
  areaValue: number;
  areaUnit: "acre" | "hectare" | "bigha";
  soilType: string;
  irrigationType: string;
  village: string;
  tehsil: string;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
  healthScore: number;
  createdAt: string;
}

/* crops (per farm) */
export interface FarmCrop {
  id: ID;
  farmId: ID;
  cropKey: string;
  nameHi: string;
  nameEn: string;
  variety: string;
  area: number;
  sowingDate: string;
  stageHi: string;
  stageEn: string;
  stageProgress: number;
  status: Severity;
  emoji: string;
}

/* crop_scans */
export interface ScanQuestionAnswer {
  questionHi: string;
  questionEn: string;
  answerHi: string;
  answerEn: string;
}

export interface CropScan {
  id: ID;
  farmId: ID;
  cropKey: string;
  cropNameHi: string;
  cropNameEn: string;
  imageUrl: string;
  createdAt: string;
  diseaseHi: string;
  diseaseEn: string;
  scientificName: string;
  confidence: number;
  severity: Severity;
  severityScore: number;
  affectedAreaHi: string;
  affectedAreaEn: string;
  spreadRisk: number;
  causesHi: string[];
  causesEn: string[];
  answers: ScanQuestionAnswer[];
  treatmentCostPerAcre: number;
  expectedSavingPerAcre: number;
  recoveryDays: string;
}

/* tasks */
export interface Task {
  id: ID;
  farmId: ID;
  titleHi: string;
  titleEn: string;
  detailHi: string;
  detailEn: string;
  icon: string;
  tone: "info" | "violet" | "success" | "warning" | "gold";
  windowHi: string;
  windowEn: string;
  date: string;
  priority: Priority;
  completed: boolean;
  completedAtHi?: string;
  completedAtEn?: string;
}

/* expenses */
export interface Expense {
  id: ID;
  farmId: ID;
  categoryKey: string;
  labelHi: string;
  labelEn: string;
  amount: number;
  date: string;
  icon: string;
}

/* notifications */
export interface Notification {
  id: ID;
  kind: "weather" | "disease" | "community" | "task" | "market";
  titleHi: string;
  titleEn: string;
  bodyHi: string;
  bodyEn: string;
  createdAtHi: string;
  createdAtEn: string;
  read: boolean;
}

/* weather_snapshots */
export interface Weather {
  temperatureC: number;
  humidity: number;
  windKph: number;
  rainChance: number;
  conditionHi: string;
  conditionEn: string;
  icon: string;
  advisoryHi: string;
  advisoryEn: string;
  forecast: {
    dayHi: string;
    dayEn: string;
    high: number;
    low: number;
    rain: number;
    icon: string;
  }[];
}

/* recommendations */
export interface Recommendation {
  id: ID;
  icon: string;
  titleHi: string;
  titleEn: string;
  bodyHi: string;
  bodyEn: string;
  adviceHi: string;
  adviceEn: string;
  category: "smart" | "crop" | "weather";
}

/* community_alerts */
export interface CommunityAlert {
  id: ID;
  titleHi: string;
  titleEn: string;
  bodyHi: string;
  bodyEn: string;
  villagesHi: string;
  villagesEn: string;
  cropHi: string;
  cropEn: string;
  reportedAtHi: string;
  reportedAtEn: string;
  precautionsHi: string[];
  precautionsEn: string[];
  reports: number;
  helped: number;
  resolved: number;
}

/* premium_status */
export interface PremiumStatus {
  active: boolean;
  planHi: string;
  planEn: string;
  trialDaysLeft: number;
}

/* diary_entries (farm timeline) */
export interface TimelineEntry {
  id: ID;
  farmId: ID;
  date: string;
  dateHi: string;
  dateEn: string;
  kind: "scan" | "treatment" | "irrigation" | "fertilizer" | "note" | "harvest";
  titleHi: string;
  titleEn: string;
  detailHi: string;
  detailEn: string;
  icon: string;
}

/* market_prices */
export interface MarketPrice {
  cropHi: string;
  cropEn: string;
  min: number;
  max: number;
  avg: number;
  changePct: number;
  group: "grain" | "pulse" | "oilseed" | "vegetable" | "fruit";
}

/* community_posts */
export interface CommunityPost {
  id: ID;
  authorName: string;
  authorPlace: string;
  agoHi: string;
  agoEn: string;
  tagHi: string;
  tagEn: string;
  tone: "warning" | "success" | "info";
  bodyHi: string;
  bodyEn: string;
  imageUrl?: string;
  replies: number;
  likes: number;
}

export interface Expert {
  id: ID;
  name: string;
  specialityHi: string;
  specialityEn: string;
  experienceHi: string;
  experienceEn: string;
  rating: number;
  answers: number;
}
