import type React from 'react';

// ========== 共享基础类型 ==========

export interface ScreeningRecord {
  id: number;
  date: string;
  score: number;
  level: string;
  suggestion: string;
}

export interface HotlineRecord {
  id: number;
  date: string;
  issue: string;
  status: string;
}

export interface ReferralRecord {
  id: number;
  date: string;
  from: string;
  to: string;
  reason: string;
  status: string;
}

export interface FollowUpRecord {
  id: number;
  date: string;
  staff: string;
  content: string;
}

export interface FeedbackRecord {
  id: number;
  date: string;
  from: string;
  content: string;
}

export interface Resident {
  id: number;
  name: string;
  age: number;
  gender: string;
  address: string;
  riskLevel: string;
  status: string;
  lastVisit: string;
  phone?: string;
  familyContact?: string;
  familyPhone?: string;
}

export interface PatientDetail extends Resident {
  riskTags: string[];
  moodTrend: number[];
  screeningRecords: ScreeningRecord[];
  hotlineRecords: HotlineRecord[];
  referralRecords: ReferralRecord[];
  followUpRecords: FollowUpRecord[];
  familyFeedback: FeedbackRecord[];
  communityFeedback: FeedbackRecord[];
  schoolFeedback: FeedbackRecord[];
  keyReminders: string[];
}

export interface Task {
  id: number;
  type: string;
  patient: string;
  priority: string;
  status: string;
  time: string;
}

export interface Alert {
  id: number;
  patient: string;
  risk: string;
  reason: string;
  time: string;
}

export interface Assessment {
  id: number;
  patient: string;
  score: number;
  level: string;
  suggestion: string;
  status: string;
}

export interface TownData {
  id: number;
  name: string;
  riskIndex: number;
  screeningCount: number;
  highRiskCount: number;
  hotlineCount: number;
  referralCount: number;
  followUpRate: number;
  satisfaction: number;
}

export interface TownCase {
  id: number;
  name: string;
  age: number;
  riskLevel: string;
  issue: string;
  lastUpdate: string;
}

export interface DoctorReferral {
  id: number;
  patient: string;
  from: string;
  to: string;
  reason: string;
  status: string;
  time: string;
}

export interface DoctorHotline {
  id: number;
  caller: string;
  phone: string;
  time: string;
  content: string;
  status: string;
  level: string;
}

// ========== 基层协同端类型 ==========

export interface CaseType {
  id: number;
  name: string;
  age: number;
  gender: string;
  town: string;
  channel: string;
  riskLevel: string;
  status: string;
  reportTime: string;
  symptoms: string;
  doctorFeedback?: string;
  nextStep?: string;
}

export interface CourseChapter {
  id: number;
  title: string;
  content: string;
  duration: string;
  keyPoints: string[];
  examples: { title: string; desc: string }[];
}

export interface ManualStep {
  step: number;
  title: string;
  desc: string;
  caution?: string;
}

export interface GrassrootsActivity {
  id: number;
  name: string;
  type: string;
  date: string;
  status: string;
  location: string;
  organizer: string;
  targetGroup?: string;
  purpose?: string;
  participants?: number;
  feedback?: string;
}

export interface FollowUpTask {
  id: number;
  patientName: string;
  age: number;
  address: string;
  riskLevel: string;
  type: string;
  status: string;
  keyObservations: string[];
  lastVisit: string;
}

// ========== 高校协作端类型 ==========

export interface UniversityUserProfile {
  name: string;
  college: string;
  grade: string;
  role: string;
  completedCourses: number;
  availableTasks: number;
  participatedActivities: number;
  totalHours: number;
  points: number;
  level: number;
  badges: number;
}

export interface UniversityTask {
  id: number;
  title: string;
  type: string;
  status: string;
  deadline: string;
  points: number;
  duration: number;
  description: string;
}

export interface UniversityActivity {
  id: number;
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  status: string;
  participants: number;
  maxParticipants: number;
}

export interface UniversityCourseChapter {
  id: number;
  title: string;
  content: string;
  duration: string;
}

export interface UniversityCourse {
  id: number;
  title: string;
  desc: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  completed: boolean;
  chapters: UniversityCourseChapter[];
}

export interface ReviewItem {
  id: number;
  title: string;
  type: string;
  flow: string;
  status: string;
  submitter: string;
  team: string;
  submitTime: string;
  preview: string;
}

export interface PublicityTask {
  id: number;
  title: string;
  type: string;
  deadline: string;
  status: string;
  participants: number;
  max: number;
  description: string;
  requirements: string[];
  materials: string[];
  workflow: string[];
}

// ========== 登录类型 ==========

export interface LoginConfig {
  role: 'doctor' | 'grassroots' | 'university' | 'service';
  title: string;
  subtitle: string;
  gradient: string;
  brandTitle: string;
  brandSubtitle: string;
  features: string[];
}

// ========== 服务对象端类型 ==========

export interface BannerItem {
  id: number;
  title: string;
  image: string;
  link: string;
}

export interface IdentityEntry {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface CoreFunction {
  id: string;
  name: string;
  icon: string;
  desc: string;
  color: string;
}

export interface KeyGroup {
  id: string;
  name: string;
  image: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  desc: string;
  icon: string;
  color: string;
}

// ========== 学校端类型 ==========

export interface StudentReportItem {
  id: number;
  studentName: string;
  className: string;
  grade: string;
  reportTime: string;
  reportMethod: '语音上报' | '手动填表';
  urgency: '红色关注' | '黄色关注' | '绿色正常';
  status: string;
  summary: string;
  emotions?: string[];
  behaviors?: string[];
  highRiskSignals?: string[];
  teacherNote?: string;
  counselorFeedback?: string;
}

export interface RiskBoardItem {
  id: number;
  studentName: string;
  className: string;
  grade: string;
  riskLevel: '红色关注' | '黄色关注' | '绿色正常';
  sources: string[];
  recentChanges: string;
  aiSummary: string;
  lastUpdate: string;
}

export interface StudentProfileItem {
  id: number;
  name: string;
  className: string;
  grade: string;
  gender: string;
  familyContact: string;
  history: string;
  timeline: { date: string; event: string; type: string }[];
  assessments: { date: string; type: string; score: string; level: string }[];
  counselingRecords: { date: string; topic: string; summary: string }[];
  followUpRecords: { date: string; method: string; status: string; plan: string }[];
}

export interface CounselingAppointmentItem {
  id: number;
  studentName: string;
  className: string;
  topic: string;
  urgency: string;
  preferredTime: string;
  status: string;
  aiSummary: string;
}

export interface CrisisDisposalItem {
  id: number;
  studentName: string;
  className: string;
  triggerSource: string;
  triggerTime: string;
  status: string;
  steps: { step: number; content: string; completed: boolean }[];
}

export interface ParentCommunicationItem {
  id: number;
  studentName: string;
  className: string;
  date: string;
  method: string;
  topic: string;
  summary: string;
  parentFeedback: string;
  parentConfirmed: boolean;
  followUpActions: string[];
  nextContactDate: string;
}

export interface SchoolReferralItem {
  id: number;
  studentName: string;
  className: string;
  reason: string;
  targetHospital: string;
  status: string;
  parentAuthorized: boolean;
  submitTime: string;
  materials: string[];
}

export interface FollowUpPlanItem {
  id: number;
  studentName: string;
  className: string;
  planType: string;
  frequency: string;
  startDate: string;
  nextDate: string;
  status: string;
  lastRecord: string;
}

export interface AdminDashboardData {
  totalStudents: number;
  assessmentCompletionRate: number;
  emotionCheckinRate: number;
  highRiskRatio: number;
  teacherReportCount: number;
  counselingCount: number;
  parentCommCount: number;
  activityCount: number;
  referralCount: number;
  followUpCount: number;
  pendingHighRiskCases: number;
  riskDistribution: { level: string; count: number; color: string }[];
  monthlyTrend: { month: string; counseling: number; reports: number; followUps: number }[];
  stressorDistribution: { type: string; count: number }[];
  gradeComparison: { grade: string; riskRate: number; checkinRate: number }[];
}

// ========== 医院端类型 ==========

export interface ReferralReceiveItem {
  id: number;
  studentName: string;
  className: string;
  schoolName: string;
  submitTime: string;
  reason: string;
  urgency: string;
  status: string;
  summary: string;
}

// ========== Sidebar 配置类型 ==========

export interface SidebarMenuItem {
  key: string;
  label: string;
  icon: string;
}
