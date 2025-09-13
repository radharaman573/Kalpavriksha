import { useState } from "react"
import Header from "./Header"
import GrowthTreeDashboard from "./GrowthTreeDashboard"
import AttendanceTracker from "./AttendanceTracker"
import AnnouncementCard from "./AnnouncementCard"
import CurriculumModule from "./CurriculumModule"
import Analytics from "./Analytics"
import ELibrary from "./ELibrary"
import Messages from "./Messages"
import SchoolBusLocator from "./SchoolBusLocator"
import ThemeToggle from "./ThemeToggle"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, BookOpen, Megaphone, Award, BarChart3, Users, Bell, MessageSquare, Library, Bus } from "lucide-react"

interface MainDashboardProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
  userName: string
  userAvatar?: string
}

export default function MainDashboard({ userRole, userName, userAvatar }: MainDashboardProps) {
  const [selectedTab, setSelectedTab] = useState('overview')

  // Mock data for different components
  const mockAchievements = [
    { id: '1', name: 'Perfect Week', description: '100% attendance for a week', icon: 'star', earned: true },
    { id: '2', name: 'Knowledge Seeker', description: 'Complete 5 curriculum modules', icon: 'target', earned: true },
    { id: '3', name: 'Rising Star', description: 'Maintain 90% attendance', icon: 'trend', earned: false, progress: 75 },
    { id: '4', name: 'Green Thumb', description: 'Unlock your first tree level', icon: 'leaf', earned: false, progress: 45 }
  ]

  const mockAttendanceRecords = [
    { date: '2024-01-15', status: 'present' as const, checkInTime: '08:30', checkOutTime: '15:45' },
    { date: '2024-01-14', status: 'present' as const, checkInTime: '08:25', checkOutTime: '15:40' },
    { date: '2024-01-13', status: 'late' as const, checkInTime: '08:45', checkOutTime: '15:45' },
    { date: '2024-01-12', status: 'present' as const, checkInTime: '08:20', checkOutTime: '15:30' },
    { date: '2024-01-11', status: 'absent' as const },
    { date: '2024-01-10', status: 'present' as const, checkInTime: '08:35', checkOutTime: '15:50' }
  ]

  const mockAnnouncements = [
    {
      id: '1',
      title: 'Mid-Term Examination Schedule Released',
      content: 'The mid-term examination schedule for all classes has been released. Please check the detailed timetable on the curriculum section.',
      type: 'exam' as const,
      author: 'Dr. Sarah Williams',
      authorRole: 'principal' as const,
      date: '2024-01-16T09:30:00Z',
      isPinned: true,
      targetAudience: 'students' as const,
      readStatus: false
    },
    {
      id: '2',
      title: 'Science Fair Registration Open',
      content: 'Registration for the annual science fair is now open. Students can register their projects until January 30th.',
      type: 'event' as const,
      author: 'Prof. Michael Chen',
      authorRole: 'teacher' as const,
      date: '2024-01-15T14:20:00Z',
      isPinned: false,
      targetAudience: 'all' as const,
      readStatus: true
    }
  ]

  const mockCurriculumItems = [
    { id: '1', title: 'Introduction to Algebra', type: 'lesson' as const, description: 'Basic concepts and operations in algebra', completed: true, estimatedTime: 45, points: 100, difficulty: 'easy' as const },
    { id: '2', title: 'Linear Equations Practice', type: 'assignment' as const, description: 'Solve 10 linear equations', completed: true, dueDate: '2024-01-20T23:59:00Z', estimatedTime: 60, points: 150, difficulty: 'medium' as const },
    { id: '3', title: 'Quadratic Equations Quiz', type: 'quiz' as const, description: 'Test your understanding', completed: false, dueDate: '2024-01-25T23:59:00Z', estimatedTime: 30, points: 200, difficulty: 'hard' as const }
  ]

  const getQuickStats = () => {
    switch (userRole) {
      case 'student':
        return [
          { label: 'Attendance Rate', value: '92%', icon: Calendar, color: 'text-green-600' },
          { label: 'Modules Completed', value: '12/20', icon: BookOpen, color: 'text-blue-600' },
          { label: 'Achievement Points', value: '1,247', icon: Award, color: 'text-amber-600' },
          { label: 'Tree Level', value: 'Level 4', icon: BarChart3, color: 'text-purple-600' }
        ]
      case 'teacher':
        return [
          { label: 'Classes', value: '6', icon: Users, color: 'text-green-600' },
          { label: 'Students', value: '156', icon: Users, color: 'text-blue-600' },
          { label: 'Avg Attendance', value: '89%', icon: Calendar, color: 'text-amber-600' },
          { label: 'Modules Created', value: '24', icon: BookOpen, color: 'text-purple-600' }
        ]
      case 'parent':
        return [
          { label: 'Child Attendance', value: '94%', icon: Calendar, color: 'text-green-600' },
          { label: 'Progress', value: '78%', icon: BarChart3, color: 'text-blue-600' },
          { label: 'Notifications', value: '3', icon: Bell, color: 'text-amber-600' },
          { label: 'Messages', value: '2', icon: Megaphone, color: 'text-purple-600' }
        ]
      case 'principal':
        return [
          { label: 'Total Students', value: '1,245', icon: Users, color: 'text-green-600' },
          { label: 'Teachers', value: '78', icon: Users, color: 'text-blue-600' },
          { label: 'School Attendance', value: '91%', icon: Calendar, color: 'text-amber-600' },
          { label: 'Performance Score', value: '8.7/10', icon: BarChart3, color: 'text-purple-600' }
        ]
    }
  }

  return (
    <div className="min-h-full bg-background">
      <Header 
        userRole={userRole}
        userName={userName}
        userAvatar={userAvatar}
        notificationCount={3}
      />
      
      <div className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-heading font-bold text-primary mb-2">
                Welcome back, {userName.split(' ')[0]}!
              </h1>
              <p className="text-muted-foreground">
                {userRole === 'student' && "Continue your learning journey and grow your knowledge tree."}
                {userRole === 'teacher' && "Inspire minds and track your students' progress."}
                {userRole === 'parent' && "Stay connected with your child's educational journey."}
                {userRole === 'principal' && "Oversee your school's growth and performance."}
              </p>
            </div>
            <ThemeToggle />
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {getQuickStats().map((stat, index) => (
              <Card key={index} className="hover-elevate transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full bg-muted ${stat.color}`}>
                      <stat.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{stat.label}</p>
                      <p className="text-xl font-bold">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-8 gap-1">
            <TabsTrigger value="overview" data-testid="tab-overview" className="flex items-center gap-1">
              <Award className="h-4 w-4" />
              <span className="hidden sm:block">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="attendance" data-testid="tab-attendance" className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:block">Attendance</span>
            </TabsTrigger>
            <TabsTrigger value="curriculum" data-testid="tab-curriculum" className="flex items-center gap-1">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:block">Curriculum</span>
            </TabsTrigger>
            <TabsTrigger value="announcements" data-testid="tab-announcements" className="flex items-center gap-1">
              <Megaphone className="h-4 w-4" />
              <span className="hidden sm:block">Announcements</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" data-testid="tab-analytics" className="flex items-center gap-1">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:block">Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="elibrary" data-testid="tab-elibrary" className="flex items-center gap-1">
              <Library className="h-4 w-4" />
              <span className="hidden sm:block">E-Library</span>
            </TabsTrigger>
            <TabsTrigger value="messages" data-testid="tab-messages" className="flex items-center gap-1">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:block">Messages</span>
            </TabsTrigger>
            <TabsTrigger value="bus" data-testid="tab-bus" className="flex items-center gap-1">
              <Bus className="h-4 w-4" />
              <span className="hidden sm:block">Bus Tracker</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <GrowthTreeDashboard 
              userRole={userRole}
              userName={userName}
              attendanceRate={92}
              curriculumCompletion={78}
              achievements={mockAchievements}
              treeLevel={4}
              totalPoints={1247}
            />
          </TabsContent>

          <TabsContent value="attendance">
            <AttendanceTracker 
              userRole={userRole}
              attendanceRecords={mockAttendanceRecords}
              currentStatus="checked-in"
              todayAttendance={{
                date: '2024-01-16',
                status: 'present',
                checkInTime: '08:30'
              }}
              userId={userRole === 'student' ? 'STU001' : userRole === 'teacher' ? 'TCH001' : 'PRN001'}
              userName={userName}
            />
          </TabsContent>

          <TabsContent value="curriculum">
            <div className="space-y-6">
              <CurriculumModule 
                title="Algebra Fundamentals"
                subject="Mathematics"
                description="Master the fundamental concepts of algebra including linear and quadratic equations."
                items={mockCurriculumItems}
                progress={67}
                totalPoints={450}
                earnedPoints={250}
                userRole={userRole}
                onItemClick={(id, type) => console.log('Curriculum item clicked:', id, type)}
                onStartModule={() => console.log('Starting module')}
              />
              
              <CurriculumModule 
                title="Introduction to Physics"
                subject="Science"
                description="Explore the fundamental laws of physics and their applications."
                items={[
                  { id: '5', title: 'Laws of Motion', type: 'lesson' as const, description: 'Newton\'s laws explained', completed: false, estimatedTime: 50, points: 120, difficulty: 'medium' as const },
                  { id: '6', title: 'Force and Energy', type: 'assignment' as const, description: 'Calculate forces and energy', completed: false, dueDate: '2024-01-28T23:59:00Z', estimatedTime: 75, points: 180, difficulty: 'hard' as const }
                ]}
                progress={25}
                totalPoints={300}
                earnedPoints={0}
                userRole={userRole}
                onItemClick={(id, type) => console.log('Physics item clicked:', id, type)}
                onStartModule={() => console.log('Starting physics module')}
              />
            </div>
          </TabsContent>

          <TabsContent value="announcements">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-heading font-semibold">Recent Announcements</h2>
                <Badge variant="secondary" className="text-xs">
                  {mockAnnouncements.filter(a => !a.readStatus).length} unread
                </Badge>
              </div>
              
              {mockAnnouncements.map(announcement => (
                <AnnouncementCard 
                  key={announcement.id}
                  announcement={announcement}
                  onMarkAsRead={(id) => console.log('Mark as read:', id)}
                  onViewDetails={(id) => console.log('View details:', id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <Analytics userRole={userRole} />
          </TabsContent>

          <TabsContent value="elibrary">
            <ELibrary userRole={userRole} />
          </TabsContent>

          <TabsContent value="messages">
            <Messages userRole={userRole} />
          </TabsContent>

          <TabsContent value="bus">
            <SchoolBusLocator userRole={userRole} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}