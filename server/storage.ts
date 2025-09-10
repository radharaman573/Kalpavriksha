import { 
  users, students, teachers, classes, attendance, curriculumModules, 
  curriculumItems, studentProgress, achievements, studentAchievements,
  announcements, announcementReads,
  type User, type InsertUser, type Student, type InsertStudent,
  type Teacher, type InsertTeacher, type Class, type InsertClass,
  type Attendance, type InsertAttendance, type CurriculumModule, type InsertCurriculumModule,
  type CurriculumItem, type InsertCurriculumItem, type StudentProgress, type InsertStudentProgress,
  type Achievement, type InsertAchievement, type StudentAchievement, type InsertStudentAchievement,
  type Announcement, type InsertAnnouncement, type AnnouncementRead, type InsertAnnouncementRead
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, gte, lte, count, sum, avg } from "drizzle-orm";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined>;
  
  // Student methods
  getStudent(userId: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: string, updates: Partial<InsertStudent>): Promise<Student | undefined>;
  getStudentsByGrade(grade: string, section?: string): Promise<Student[]>;
  
  // Teacher methods  
  getTeacher(userId: string): Promise<Teacher | undefined>;
  createTeacher(teacher: InsertTeacher): Promise<Teacher>;
  updateTeacher(id: string, updates: Partial<InsertTeacher>): Promise<Teacher | undefined>;
  
  // Class methods
  getClass(id: string): Promise<Class | undefined>;
  createClass(classData: InsertClass): Promise<Class>;
  getClassesByTeacher(teacherId: string): Promise<Class[]>;
  getClassesByGrade(grade: string, section?: string): Promise<Class[]>;
  
  // Attendance methods
  createAttendance(attendance: InsertAttendance): Promise<Attendance>;
  getAttendanceByStudent(studentId: string, startDate?: Date, endDate?: Date): Promise<Attendance[]>;
  getAttendanceByClass(classId: string, date: Date): Promise<Attendance[]>;
  updateAttendance(id: string, updates: Partial<InsertAttendance>): Promise<Attendance | undefined>;
  
  // Curriculum methods
  createCurriculumModule(module: InsertCurriculumModule): Promise<CurriculumModule>;
  getCurriculumModule(id: string): Promise<CurriculumModule | undefined>;
  getCurriculumModulesByGrade(grade: string): Promise<CurriculumModule[]>;
  createCurriculumItem(item: InsertCurriculumItem): Promise<CurriculumItem>;
  getCurriculumItemsByModule(moduleId: string): Promise<CurriculumItem[]>;
  
  // Student Progress methods
  createStudentProgress(progress: InsertStudentProgress): Promise<StudentProgress>;
  getStudentProgress(studentId: string, curriculumItemId: string): Promise<StudentProgress | undefined>;
  getStudentProgressByStudent(studentId: string): Promise<StudentProgress[]>;
  updateStudentProgress(id: string, updates: Partial<InsertStudentProgress>): Promise<StudentProgress | undefined>;
  
  // Achievement methods
  createAchievement(achievement: InsertAchievement): Promise<Achievement>;
  getAchievements(): Promise<Achievement[]>;
  createStudentAchievement(studentAchievement: InsertStudentAchievement): Promise<StudentAchievement>;
  getStudentAchievements(studentId: string): Promise<StudentAchievement[]>;
  
  // Announcement methods
  createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement>;
  getAnnouncements(targetAudience?: string, limit?: number): Promise<Announcement[]>;
  updateAnnouncement(id: string, updates: Partial<InsertAnnouncement>): Promise<Announcement | undefined>;
  createAnnouncementRead(read: InsertAnnouncementRead): Promise<AnnouncementRead>;
  getAnnouncementReads(userId: string): Promise<AnnouncementRead[]>;
  
  // Analytics methods
  getStudentStats(studentId: string): Promise<{
    attendanceRate: number;
    totalPoints: number;
    treeLevel: number;
    completedModules: number;
    totalAchievements: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User methods
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User | undefined> {
    const [updatedUser] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updatedUser || undefined;
  }

  // Student methods
  async getStudent(userId: string): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.userId, userId));
    return student || undefined;
  }

  async createStudent(student: InsertStudent): Promise<Student> {
    const [newStudent] = await db.insert(students).values(student).returning();
    return newStudent;
  }

  async updateStudent(id: string, updates: Partial<InsertStudent>): Promise<Student | undefined> {
    const [updatedStudent] = await db
      .update(students)
      .set(updates)
      .where(eq(students.id, id))
      .returning();
    return updatedStudent || undefined;
  }

  async getStudentsByGrade(grade: string, section?: string): Promise<Student[]> {
    const conditions = [eq(students.grade, grade)];
    if (section) {
      conditions.push(eq(students.section, section));
    }
    return await db.select().from(students).where(and(...conditions));
  }

  // Teacher methods
  async getTeacher(userId: string): Promise<Teacher | undefined> {
    const [teacher] = await db.select().from(teachers).where(eq(teachers.userId, userId));
    return teacher || undefined;
  }

  async createTeacher(teacher: InsertTeacher): Promise<Teacher> {
    const [newTeacher] = await db.insert(teachers).values(teacher).returning();
    return newTeacher;
  }

  async updateTeacher(id: string, updates: Partial<InsertTeacher>): Promise<Teacher | undefined> {
    const [updatedTeacher] = await db
      .update(teachers)
      .set(updates)
      .where(eq(teachers.id, id))
      .returning();
    return updatedTeacher || undefined;
  }

  // Class methods
  async getClass(id: string): Promise<Class | undefined> {
    const [classData] = await db.select().from(classes).where(eq(classes.id, id));
    return classData || undefined;
  }

  async createClass(classData: InsertClass): Promise<Class> {
    const [newClass] = await db.insert(classes).values(classData).returning();
    return newClass;
  }

  async getClassesByTeacher(teacherId: string): Promise<Class[]> {
    return await db.select().from(classes).where(eq(classes.teacherId, teacherId));
  }

  async getClassesByGrade(grade: string, section?: string): Promise<Class[]> {
    const conditions = [eq(classes.grade, grade)];
    if (section) {
      conditions.push(eq(classes.section, section));
    }
    return await db.select().from(classes).where(and(...conditions));
  }

  // Attendance methods
  async createAttendance(attendanceData: InsertAttendance): Promise<Attendance> {
    const [newAttendance] = await db.insert(attendance).values(attendanceData).returning();
    return newAttendance;
  }

  async getAttendanceByStudent(studentId: string, startDate?: Date, endDate?: Date): Promise<Attendance[]> {
    let conditions = [eq(attendance.studentId, studentId)];
    if (startDate) {
      conditions.push(gte(attendance.date, startDate));
    }
    if (endDate) {
      conditions.push(lte(attendance.date, endDate));
    }
    return await db.select().from(attendance).where(and(...conditions)).orderBy(desc(attendance.date));
  }

  async getAttendanceByClass(classId: string, date: Date): Promise<Attendance[]> {
    return await db.select().from(attendance).where(
      and(eq(attendance.classId, classId), eq(attendance.date, date))
    );
  }

  async updateAttendance(id: string, updates: Partial<InsertAttendance>): Promise<Attendance | undefined> {
    const [updatedAttendance] = await db
      .update(attendance)
      .set(updates)
      .where(eq(attendance.id, id))
      .returning();
    return updatedAttendance || undefined;
  }

  // Curriculum methods
  async createCurriculumModule(module: InsertCurriculumModule): Promise<CurriculumModule> {
    const [newModule] = await db.insert(curriculumModules).values(module).returning();
    return newModule;
  }

  async getCurriculumModule(id: string): Promise<CurriculumModule | undefined> {
    const [module] = await db.select().from(curriculumModules).where(eq(curriculumModules.id, id));
    return module || undefined;
  }

  async getCurriculumModulesByGrade(grade: string): Promise<CurriculumModule[]> {
    return await db.select().from(curriculumModules).where(eq(curriculumModules.grade, grade));
  }

  async createCurriculumItem(item: InsertCurriculumItem): Promise<CurriculumItem> {
    const [newItem] = await db.insert(curriculumItems).values(item).returning();
    return newItem;
  }

  async getCurriculumItemsByModule(moduleId: string): Promise<CurriculumItem[]> {
    return await db.select().from(curriculumItems)
      .where(eq(curriculumItems.moduleId, moduleId))
      .orderBy(curriculumItems.orderIndex);
  }

  // Student Progress methods
  async createStudentProgress(progress: InsertStudentProgress): Promise<StudentProgress> {
    const [newProgress] = await db.insert(studentProgress).values(progress).returning();
    return newProgress;
  }

  async getStudentProgress(studentId: string, curriculumItemId: string): Promise<StudentProgress | undefined> {
    const [progress] = await db.select().from(studentProgress).where(
      and(
        eq(studentProgress.studentId, studentId),
        eq(studentProgress.curriculumItemId, curriculumItemId)
      )
    );
    return progress || undefined;
  }

  async getStudentProgressByStudent(studentId: string): Promise<StudentProgress[]> {
    return await db.select().from(studentProgress).where(eq(studentProgress.studentId, studentId));
  }

  async updateStudentProgress(id: string, updates: Partial<InsertStudentProgress>): Promise<StudentProgress | undefined> {
    const [updatedProgress] = await db
      .update(studentProgress)
      .set({ ...updates, lastAccessedAt: new Date() })
      .where(eq(studentProgress.id, id))
      .returning();
    return updatedProgress || undefined;
  }

  // Achievement methods
  async createAchievement(achievement: InsertAchievement): Promise<Achievement> {
    const [newAchievement] = await db.insert(achievements).values(achievement).returning();
    return newAchievement;
  }

  async getAchievements(): Promise<Achievement[]> {
    return await db.select().from(achievements).where(eq(achievements.isActive, true));
  }

  async createStudentAchievement(studentAchievement: InsertStudentAchievement): Promise<StudentAchievement> {
    const [newStudentAchievement] = await db.insert(studentAchievements).values(studentAchievement).returning();
    return newStudentAchievement;
  }

  async getStudentAchievements(studentId: string): Promise<StudentAchievement[]> {
    return await db.select().from(studentAchievements).where(eq(studentAchievements.studentId, studentId));
  }

  // Announcement methods
  async createAnnouncement(announcement: InsertAnnouncement): Promise<Announcement> {
    const [newAnnouncement] = await db.insert(announcements).values(announcement).returning();
    return newAnnouncement;
  }

  async getAnnouncements(targetAudience?: string, limit = 50): Promise<Announcement[]> {
    if (targetAudience && targetAudience !== 'all') {
      return await db.select().from(announcements)
        .where(
          and(
            eq(announcements.isActive, true),
            or(
              eq(announcements.targetAudience, 'all'),
              eq(announcements.targetAudience, targetAudience as any)
            )
          )
        )
        .orderBy(desc(announcements.isPinned), desc(announcements.createdAt))
        .limit(limit);
    } else {
      return await db.select().from(announcements)
        .where(eq(announcements.isActive, true))
        .orderBy(desc(announcements.isPinned), desc(announcements.createdAt))
        .limit(limit);
    }
  }

  async updateAnnouncement(id: string, updates: Partial<InsertAnnouncement>): Promise<Announcement | undefined> {
    const [updatedAnnouncement] = await db
      .update(announcements)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(announcements.id, id))
      .returning();
    return updatedAnnouncement || undefined;
  }

  async createAnnouncementRead(read: InsertAnnouncementRead): Promise<AnnouncementRead> {
    const [newRead] = await db.insert(announcementReads).values(read).returning();
    return newRead;
  }

  async getAnnouncementReads(userId: string): Promise<AnnouncementRead[]> {
    return await db.select().from(announcementReads).where(eq(announcementReads.userId, userId));
  }

  // Analytics methods
  async getStudentStats(studentId: string): Promise<{
    attendanceRate: number;
    totalPoints: number;
    treeLevel: number;
    completedModules: number;
    totalAchievements: number;
  }> {
    // Get student basic info
    const [student] = await db.select().from(students).where(eq(students.id, studentId));
    if (!student) {
      return {
        attendanceRate: 0,
        totalPoints: 0,
        treeLevel: 1,
        completedModules: 0,
        totalAchievements: 0
      };
    }

    // Get attendance stats (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const attendanceStats = await db
      .select({
        total: count(),
        present: sum(
          db.$count(attendance, and(
            eq(attendance.studentId, studentId),
            eq(attendance.status, 'present'),
            gte(attendance.date, thirtyDaysAgo)
          ))
        )
      })
      .from(attendance)
      .where(and(
        eq(attendance.studentId, studentId),
        gte(attendance.date, thirtyDaysAgo)
      ));

    // Get completed modules count
    const completedModulesCount = await db
      .select({ count: count() })
      .from(studentProgress)
      .where(and(
        eq(studentProgress.studentId, studentId),
        eq(studentProgress.completed, true)
      ));

    // Get total achievements
    const totalAchievementsCount = await db
      .select({ count: count() })
      .from(studentAchievements)
      .where(eq(studentAchievements.studentId, studentId));

    const attendanceRate = attendanceStats[0]?.total > 0 
      ? Math.round((Number(attendanceStats[0].present) || 0) / attendanceStats[0].total * 100)
      : 0;

    return {
      attendanceRate,
      totalPoints: student.totalPoints,
      treeLevel: student.treeLevel,
      completedModules: completedModulesCount[0]?.count || 0,
      totalAchievements: totalAchievementsCount[0]?.count || 0
    };
  }
}

export const storage = new DatabaseStorage();
