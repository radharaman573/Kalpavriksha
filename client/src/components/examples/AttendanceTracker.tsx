import AttendanceTracker from '../AttendanceTracker'

export default function AttendanceTrackerExample() {
  // Mock attendance data
  const mockRecords = [
    { date: '2024-01-15', status: 'present' as const, checkInTime: '08:30', checkOutTime: '15:45' },
    { date: '2024-01-14', status: 'present' as const, checkInTime: '08:25', checkOutTime: '15:40' },
    { date: '2024-01-13', status: 'late' as const, checkInTime: '08:45', checkOutTime: '15:45' },
    { date: '2024-01-12', status: 'present' as const, checkInTime: '08:20', checkOutTime: '15:30' },
    { date: '2024-01-11', status: 'absent' as const },
    { date: '2024-01-10', status: 'present' as const, checkInTime: '08:35', checkOutTime: '15:50' },
    { date: '2024-01-09', status: 'present' as const, checkInTime: '08:30', checkOutTime: '15:45' }
  ]

  const todayRecord = {
    date: '2024-01-16',
    status: 'present' as const,
    checkInTime: '08:30'
  }

  return (
    <div className="p-6">
      <AttendanceTracker 
        userRole="student"
        attendanceRecords={mockRecords}
        currentStatus="checked-in"
        todayAttendance={todayRecord}
      />
    </div>
  )
}