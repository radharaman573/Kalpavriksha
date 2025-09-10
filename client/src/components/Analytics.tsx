import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  BarChart3, TrendingUp, Users, Calendar, Award, BookOpen,
  Target, PieChart, LineChart, Activity, Download, Filter, Clock
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"

interface AnalyticsProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
}

export default function Analytics({ userRole }: AnalyticsProps) {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetric, setSelectedMetric] = useState('overview')

  const getAnalyticsData = () => {
    switch (userRole) {
      case 'student':
        return {
          title: "Your Learning Analytics",
          description: "Track your academic progress and achievements",
          metrics: [
            { label: "Study Hours", value: "42h", change: "+12%", icon: Clock, color: "text-blue-600" },
            { label: "Assignments Completed", value: "18/20", change: "+5%", icon: BookOpen, color: "text-green-600" },
            { label: "Quiz Average", value: "87%", change: "+3%", icon: Target, color: "text-purple-600" },
            { label: "Attendance Rate", value: "95%", change: "+2%", icon: Calendar, color: "text-amber-600" }
          ],
          charts: [
            { title: "Weekly Progress", type: "line", data: "Study hours and completion rates" },
            { title: "Subject Performance", type: "bar", data: "Scores across different subjects" },
            { title: "Achievement Timeline", type: "area", data: "Points and badges earned over time" }
          ]
        }
      case 'teacher':
        return {
          title: "Class Analytics Dashboard",
          description: "Monitor student performance and class engagement",
          metrics: [
            { label: "Total Students", value: "156", change: "+3", icon: Users, color: "text-blue-600" },
            { label: "Avg Attendance", value: "89%", change: "+5%", icon: Calendar, color: "text-green-600" },
            { label: "Assignments Graded", value: "234", change: "+12", icon: BookOpen, color: "text-purple-600" },
            { label: "Class Average", value: "82%", change: "+2%", icon: TrendingUp, color: "text-amber-600" }
          ],
          charts: [
            { title: "Student Performance Trends", type: "line", data: "Class average scores over time" },
            { title: "Attendance Patterns", type: "bar", data: "Daily attendance rates" },
            { title: "Assignment Completion", type: "pie", data: "On-time vs late submissions" }
          ]
        }
      case 'parent':
        return {
          title: "Child Progress Analytics",
          description: "Monitor your child's academic journey",
          metrics: [
            { label: "Overall Grade", value: "A-", change: "+1 grade", icon: Award, color: "text-blue-600" },
            { label: "Attendance", value: "94%", change: "+2%", icon: Calendar, color: "text-green-600" },
            { label: "Completed Tasks", value: "16/18", change: "+2", icon: Target, color: "text-purple-600" },
            { label: "Study Time", value: "35h", change: "+8h", icon: BookOpen, color: "text-amber-600" }
          ],
          charts: [
            { title: "Academic Progress", type: "line", data: "Grades and performance trends" },
            { title: "Subject Strengths", type: "radar", data: "Performance across subjects" },
            { title: "Activity Overview", type: "bar", data: "Study hours and engagement" }
          ]
        }
      case 'principal':
        return {
          title: "School Analytics Overview",
          description: "Comprehensive insights into school performance",
          metrics: [
            { label: "Total Students", value: "1,245", change: "+45", icon: Users, color: "text-blue-600" },
            { label: "School Attendance", value: "91%", change: "+3%", icon: Calendar, color: "text-green-600" },
            { label: "Active Teachers", value: "78", change: "+2", icon: Users, color: "text-purple-600" },
            { label: "Performance Score", value: "8.7/10", change: "+0.3", icon: TrendingUp, color: "text-amber-600" }
          ],
          charts: [
            { title: "School Performance Trends", type: "line", data: "Overall academic metrics" },
            { title: "Department Analysis", type: "bar", data: "Performance by department" },
            { title: "Resource Utilization", type: "pie", data: "Classroom and facility usage" }
          ]
        }
      default:
        return { title: "", description: "", metrics: [], charts: [] }
    }
  }

  const analyticsData = getAnalyticsData()

  const subjectPerformance = [
    { subject: "Mathematics", score: 92, progress: 92, color: "bg-blue-500" },
    { subject: "Science", score: 88, progress: 88, color: "bg-green-500" },
    { subject: "English", score: 85, progress: 85, color: "bg-purple-500" },
    { subject: "History", score: 90, progress: 90, color: "bg-amber-500" },
    { subject: "Geography", score: 87, progress: 87, color: "bg-red-500" }
  ]

  const recentActivity = [
    { action: "Completed Math Quiz", time: "2 hours ago", score: "95%", type: "success" },
    { action: "Submitted Science Project", time: "1 day ago", score: "A+", type: "success" },
    { action: "Missed History Class", time: "2 days ago", score: "", type: "warning" },
    { action: "Earned 'Study Streak' Badge", time: "3 days ago", score: "25 points", type: "achievement" },
    { action: "Completed English Essay", time: "5 days ago", score: "B+", type: "success" }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-semibold text-primary mb-2">
            {analyticsData.title}
          </h2>
          <p className="text-muted-foreground">{analyticsData.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {analyticsData.metrics.map((metric, index) => (
          <Card key={index} className="hover-elevate transition-colors">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-full bg-muted ${metric.color}`}>
                  <metric.icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{metric.label}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xl font-bold">{metric.value}</p>
                    <Badge 
                      variant={metric.change.startsWith('+') ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {metric.change}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Subject Performance */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading">
              <BarChart3 className="h-5 w-5 text-primary" />
              {userRole === 'student' ? 'Subject Performance' : 'Performance Overview'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectPerformance.map((subject, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{subject.subject}</span>
                    <span className="text-muted-foreground">{subject.score}%</span>
                  </div>
                  <div className="relative">
                    <Progress value={subject.progress} className="h-2" />
                    <div 
                      className={`absolute top-0 left-0 h-2 rounded-full ${subject.color}`}
                      style={{ width: `${subject.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading">
              <Activity className="h-5 w-5 text-primary" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-amber-500' :
                    activity.type === 'achievement' ? 'bg-purple-500' : 'bg-blue-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.action}</p>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                      {activity.score && (
                        <Badge variant="outline" className="text-xs">
                          {activity.score}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chart Placeholders */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {analyticsData.charts.map((chart, index) => (
          <Card key={index} className="hover-elevate">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-heading text-lg">
                {chart.type === 'line' && <LineChart className="h-5 w-5 text-primary" />}
                {chart.type === 'bar' && <BarChart3 className="h-5 w-5 text-primary" />}
                {chart.type === 'pie' && <PieChart className="h-5 w-5 text-primary" />}
                {chart.type === 'area' && <TrendingUp className="h-5 w-5 text-primary" />}
                {chart.type === 'radar' && <Target className="h-5 w-5 text-primary" />}
                {chart.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-48 flex items-center justify-center bg-muted/30 rounded-lg border-2 border-dashed border-muted">
                <div className="text-center">
                  <div className="text-4xl mb-2">
                    {chart.type === 'line' && '📈'}
                    {chart.type === 'bar' && '📊'}
                    {chart.type === 'pie' && '🥧'}
                    {chart.type === 'area' && '📈'}
                    {chart.type === 'radar' && '🎯'}
                  </div>
                  <p className="text-sm text-muted-foreground">{chart.data}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading">
            <TrendingUp className="h-5 w-5 text-primary" />
            Key Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-blue-800 dark:text-blue-300 mb-1">📚 Study Pattern</h4>
              <p className="text-sm text-blue-700 dark:text-blue-400">
                {userRole === 'student' && "You're most productive during morning hours with 85% better focus"}
                {userRole === 'teacher' && "Students show 23% better performance in interactive sessions"}
                {userRole === 'parent' && "Your child performs best in Mathematics with consistent improvement"}
                {userRole === 'principal' && "School performance improved by 15% with new teaching methods"}
              </p>
            </div>
            
            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <h4 className="font-semibold text-green-800 dark:text-green-300 mb-1">🎯 Achievement</h4>
              <p className="text-sm text-green-700 dark:text-green-400">
                {userRole === 'student' && "You've maintained a 7-day study streak! Keep it up"}
                {userRole === 'teacher' && "Your class achieved 95% assignment completion rate this week"}
                {userRole === 'parent' && "Your child earned 3 new achievement badges this month"}
                {userRole === 'principal' && "School achieved 91% overall attendance - highest this year"}
              </p>
            </div>
            
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
              <h4 className="font-semibold text-amber-800 dark:text-amber-300 mb-1">⚡ Recommendation</h4>
              <p className="text-sm text-amber-700 dark:text-amber-400">
                {userRole === 'student' && "Focus more on History - it's your opportunity subject"}
                {userRole === 'teacher' && "Consider more group activities for better engagement"}
                {userRole === 'parent' && "Encourage more reading time to boost English scores"}
                {userRole === 'principal' && "Implement peer tutoring to improve overall grades"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}