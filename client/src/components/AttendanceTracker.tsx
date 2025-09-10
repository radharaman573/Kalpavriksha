import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { format } from "date-fns"

interface AttendanceRecord {
  date: string
  status: 'present' | 'absent' | 'late'
  checkInTime?: string
  checkOutTime?: string
  location?: string
}

interface AttendanceTrackerProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
  attendanceRecords: AttendanceRecord[]
  currentStatus?: 'checked-in' | 'checked-out' | 'not-checked-in'
  todayAttendance?: AttendanceRecord
}

export default function AttendanceTracker({
  userRole,
  attendanceRecords,
  currentStatus = 'not-checked-in',
  todayAttendance
}: AttendanceTrackerProps) {
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [location, setLocation] = useState('Main Campus')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'present': case 'checked-in': return 'text-green-600 bg-green-50 dark:bg-green-900/20'
      case 'absent': case 'not-checked-in': return 'text-red-600 bg-red-50 dark:bg-red-900/20'
      case 'late': case 'checked-out': return 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20'
      default: return 'text-gray-600 bg-gray-50 dark:bg-gray-900/20'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present': case 'checked-in': return <CheckCircle className="h-4 w-4" />
      case 'absent': case 'not-checked-in': return <XCircle className="h-4 w-4" />
      case 'late': case 'checked-out': return <AlertCircle className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const handleCheckIn = () => {
    setIsCheckingIn(true)
    // Simulate location detection
    setTimeout(() => {
      console.log('Checked in at:', location)
      setIsCheckingIn(false)
    }, 2000)
  }

  const handleCheckOut = () => {
    console.log('Checked out from:', location)
  }

  const todayDate = format(new Date(), 'yyyy-MM-dd')
  const recentRecords = attendanceRecords.slice(0, 7)
  const attendanceRate = attendanceRecords.length > 0 ? 
    Math.round((attendanceRecords.filter(r => r.status === 'present').length / attendanceRecords.length) * 100) : 0

  return (
    <div className="space-y-6">
      {/* Today's Attendance Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading">
            <Calendar className="h-5 w-5 text-primary" />
            Today's Attendance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Badge className={getStatusColor(currentStatus)}>
                {getStatusIcon(currentStatus)}
                <span className="ml-1 capitalize">
                  {currentStatus.replace('-', ' ')}
                </span>
              </Badge>
              
              {todayAttendance?.checkInTime && (
                <div className="text-sm text-muted-foreground">
                  <Clock className="inline h-3 w-3 mr-1" />
                  In: {todayAttendance.checkInTime}
                  {todayAttendance.checkOutTime && ` • Out: ${todayAttendance.checkOutTime}`}
                </div>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {currentStatus === 'not-checked-in' && (
                <Button 
                  onClick={handleCheckIn}
                  disabled={isCheckingIn}
                  data-testid="button-check-in"
                  className="min-w-[120px]"
                >
                  {isCheckingIn ? 'Locating...' : 'Check In'}
                </Button>
              )}
              
              {currentStatus === 'checked-in' && (
                <Button 
                  variant="outline" 
                  onClick={handleCheckOut}
                  data-testid="button-check-out"
                >
                  Check Out
                </Button>
              )}
              
              <div className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {location}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Attendance History & Stats */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-heading">Recent Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentRecords.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className={getStatusColor(record.status)}>
                      {getStatusIcon(record.status)}
                    </Badge>
                    <div>
                      <p className="text-sm font-medium">
                        {format(new Date(record.date), 'MMM dd')}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(record.date), 'EEEE')}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right text-xs text-muted-foreground">
                    {record.checkInTime && (
                      <p>In: {record.checkInTime}</p>
                    )}
                    {record.checkOutTime && (
                      <p>Out: {record.checkOutTime}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-heading">Attendance Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">{attendanceRate}%</div>
                <p className="text-sm text-muted-foreground">Overall Rate</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-lg font-semibold text-green-600">
                    {attendanceRecords.filter(r => r.status === 'present').length}
                  </div>
                  <p className="text-xs text-muted-foreground">Present</p>
                </div>
                <div>
                  <div className="text-lg font-semibold text-yellow-600">
                    {attendanceRecords.filter(r => r.status === 'late').length}
                  </div>
                  <p className="text-xs text-muted-foreground">Late</p>
                </div>
                <div>
                  <div className="text-lg font-semibold text-red-600">
                    {attendanceRecords.filter(r => r.status === 'absent').length}
                  </div>
                  <p className="text-xs text-muted-foreground">Absent</p>
                </div>
              </div>
              
              {userRole === 'student' && attendanceRate < 85 && (
                <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
                  <p className="text-sm text-amber-800 dark:text-amber-300">
                    <AlertCircle className="inline h-4 w-4 mr-1" />
                    Attendance below 85%. Consider improving for better grades!
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}