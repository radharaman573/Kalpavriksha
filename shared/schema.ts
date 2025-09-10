import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table with role-based access
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  role: text("role", { enum: ["student", "teacher", "parent", "principal"] }).notNull(),
  avatar: text("avatar"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});

// Students table for additional student-specific data
export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  grade: text("grade").notNull(),
  section: text("section").notNull(),
  rollNumber: text("roll_number").notNull().unique(),
  parentId: varchar("parent_id").references(() => users.id),
  treeLevel: integer("tree_level").default(1).notNull(),
  totalPoints: integer("total_points").default(0).notNull(),
  attendanceRate: decimal("attendance_rate", { precision: 5, scale: 2 }).default("0").notNull()
});

// Teachers table for additional teacher-specific data
export const teachers = pgTable("teachers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  subject: text("subject").notNull(),
  department: text("department").notNull(),
  employeeId: text("employee_id").notNull().unique()
});

// Classes/Subjects table
export const classes = pgTable("classes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  subject: text("subject").notNull(),
  grade: text("grade").notNull(),
  section: text("section").notNull(),
  teacherId: varchar("teacher_id").references(() => teachers.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Attendance records
export const attendance = pgTable("attendance", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  classId: varchar("class_id").references(() => classes.id).notNull(),
  date: timestamp("date").notNull(),
  status: text("status", { enum: ["present", "absent", "late"] }).notNull(),
  checkInTime: timestamp("check_in_time"),
  checkOutTime: timestamp("check_out_time"),
  location: text("location"),
  markedBy: varchar("marked_by").references(() => users.id).notNull()
});

// Curriculum modules
export const curriculumModules = pgTable("curriculum_modules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  subject: text("subject").notNull(),
  description: text("description").notNull(),
  grade: text("grade").notNull(),
  totalPoints: integer("total_points").default(0).notNull(),
  createdBy: varchar("created_by").references(() => teachers.id).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull()
});

// Curriculum items (lessons, assignments, quizzes, etc.)
export const curriculumItems = pgTable("curriculum_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  moduleId: varchar("module_id").references(() => curriculumModules.id).notNull(),
  title: text("title").notNull(),
  type: text("type", { enum: ["lesson", "assignment", "quiz", "project", "resource"] }).notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty", { enum: ["easy", "medium", "hard"] }).notNull(),
  estimatedTime: integer("estimated_time"), // in minutes
  points: integer("points").default(0).notNull(),
  dueDate: timestamp("due_date"),
  content: text("content"), // JSON or text content
  orderIndex: integer("order_index").default(0).notNull()
});

// Student progress on curriculum items
export const studentProgress = pgTable("student_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  curriculumItemId: varchar("curriculum_item_id").references(() => curriculumItems.id).notNull(),
  completed: boolean("completed").default(false).notNull(),
  score: integer("score"), // percentage score if applicable
  timeSpent: integer("time_spent"), // in minutes
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  lastAccessedAt: timestamp("last_accessed_at").defaultNow().notNull()
});

// Achievement definitions
export const achievements = pgTable("achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  type: text("type", { enum: ["attendance", "curriculum", "performance", "social"] }).notNull(),
  criteria: text("criteria").notNull(), // JSON criteria for unlocking
  points: integer("points").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull()
});

// Student achievements (unlocked achievements)
export const studentAchievements = pgTable("student_achievements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").references(() => students.id).notNull(),
  achievementId: varchar("achievement_id").references(() => achievements.id).notNull(),
  unlockedAt: timestamp("unlocked_at").defaultNow().notNull(),
  progress: integer("progress").default(0).notNull() // for partially completed achievements
});

// Announcements
export const announcements = pgTable("announcements", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  type: text("type", { enum: ["general", "urgent", "exam", "event", "assignment"] }).notNull(),
  targetAudience: text("target_audience", { enum: ["all", "students", "teachers", "parents"] }).notNull(),
  authorId: varchar("author_id").references(() => users.id).notNull(),
  isPinned: boolean("is_pinned").default(false).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull()
});

// Announcement read status
export const announcementReads = pgTable("announcement_reads", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  announcementId: varchar("announcement_id").references(() => announcements.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  readAt: timestamp("read_at").defaultNow().notNull()
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  student: one(students),
  teacher: one(teachers),
  announcements: many(announcements),
  attendanceRecords: many(attendance),
  announcementReads: many(announcementReads)
}));

export const studentsRelations = relations(students, ({ one, many }) => ({
  user: one(users, { fields: [students.userId], references: [users.id] }),
  parent: one(users, { fields: [students.parentId], references: [users.id] }),
  attendance: many(attendance),
  progress: many(studentProgress),
  achievements: many(studentAchievements)
}));

export const teachersRelations = relations(teachers, ({ one, many }) => ({
  user: one(users, { fields: [teachers.userId], references: [users.id] }),
  classes: many(classes),
  modules: many(curriculumModules)
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  teacher: one(teachers, { fields: [classes.teacherId], references: [teachers.id] }),
  attendance: many(attendance)
}));

export const attendanceRelations = relations(attendance, ({ one }) => ({
  student: one(students, { fields: [attendance.studentId], references: [students.id] }),
  class: one(classes, { fields: [attendance.classId], references: [classes.id] }),
  markedBy: one(users, { fields: [attendance.markedBy], references: [users.id] })
}));

export const curriculumModulesRelations = relations(curriculumModules, ({ one, many }) => ({
  createdBy: one(teachers, { fields: [curriculumModules.createdBy], references: [teachers.id] }),
  items: many(curriculumItems)
}));

export const curriculumItemsRelations = relations(curriculumItems, ({ one, many }) => ({
  module: one(curriculumModules, { fields: [curriculumItems.moduleId], references: [curriculumModules.id] }),
  progress: many(studentProgress)
}));

export const studentProgressRelations = relations(studentProgress, ({ one }) => ({
  student: one(students, { fields: [studentProgress.studentId], references: [students.id] }),
  curriculumItem: one(curriculumItems, { fields: [studentProgress.curriculumItemId], references: [curriculumItems.id] })
}));

export const achievementsRelations = relations(achievements, ({ many }) => ({
  studentAchievements: many(studentAchievements)
}));

export const studentAchievementsRelations = relations(studentAchievements, ({ one }) => ({
  student: one(students, { fields: [studentAchievements.studentId], references: [students.id] }),
  achievement: one(achievements, { fields: [studentAchievements.achievementId], references: [achievements.id] })
}));

export const announcementsRelations = relations(announcements, ({ one, many }) => ({
  author: one(users, { fields: [announcements.authorId], references: [users.id] }),
  reads: many(announcementReads)
}));

export const announcementReadsRelations = relations(announcementReads, ({ one }) => ({
  announcement: one(announcements, { fields: [announcementReads.announcementId], references: [announcements.id] }),
  user: one(users, { fields: [announcementReads.userId], references: [users.id] })
}));

// Schema exports for forms
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true
});

export const insertTeacherSchema = createInsertSchema(teachers).omit({
  id: true
});

export const insertClassSchema = createInsertSchema(classes).omit({
  id: true,
  createdAt: true
});

export const insertAttendanceSchema = createInsertSchema(attendance).omit({
  id: true
});

export const insertCurriculumModuleSchema = createInsertSchema(curriculumModules).omit({
  id: true,
  createdAt: true
});

export const insertCurriculumItemSchema = createInsertSchema(curriculumItems).omit({
  id: true
});

export const insertStudentProgressSchema = createInsertSchema(studentProgress).omit({
  id: true,
  lastAccessedAt: true
});

export const insertAchievementSchema = createInsertSchema(achievements).omit({
  id: true
});

export const insertStudentAchievementSchema = createInsertSchema(studentAchievements).omit({
  id: true,
  unlockedAt: true
});

export const insertAnnouncementSchema = createInsertSchema(announcements).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertAnnouncementReadSchema = createInsertSchema(announcementReads).omit({
  id: true,
  readAt: true
});

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;

export type Teacher = typeof teachers.$inferSelect;
export type InsertTeacher = z.infer<typeof insertTeacherSchema>;

export type Class = typeof classes.$inferSelect;
export type InsertClass = z.infer<typeof insertClassSchema>;

export type Attendance = typeof attendance.$inferSelect;
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;

export type CurriculumModule = typeof curriculumModules.$inferSelect;
export type InsertCurriculumModule = z.infer<typeof insertCurriculumModuleSchema>;

export type CurriculumItem = typeof curriculumItems.$inferSelect;
export type InsertCurriculumItem = z.infer<typeof insertCurriculumItemSchema>;

export type StudentProgress = typeof studentProgress.$inferSelect;
export type InsertStudentProgress = z.infer<typeof insertStudentProgressSchema>;

export type Achievement = typeof achievements.$inferSelect;
export type InsertAchievement = z.infer<typeof insertAchievementSchema>;

export type StudentAchievement = typeof studentAchievements.$inferSelect;
export type InsertStudentAchievement = z.infer<typeof insertStudentAchievementSchema>;

export type Announcement = typeof announcements.$inferSelect;
export type InsertAnnouncement = z.infer<typeof insertAnnouncementSchema>;

export type AnnouncementRead = typeof announcementReads.$inferSelect;
export type InsertAnnouncementRead = z.infer<typeof insertAnnouncementReadSchema>;
