import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, MapPin, QrCode, Camera, Download, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { useState, useEffect, useRef } from "react"
import { format } from "date-fns"
import QRCode from 'qrcode'
import QrScanner from 'qr-scanner'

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
  userId?: string
  userName?: string
}

export default function AttendanceTracker({
  userRole,
  attendanceRecords,
  currentStatus = 'not-checked-in',
  todayAttendance,
  userId = 'user123',
  userName = 'John Doe'
}: AttendanceTrackerProps) {
  const [isCheckingIn, setIsCheckingIn] = useState(false)
  const [location, setLocation] = useState('Main Campus')
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('')
  const [showQrScanner, setShowQrScanner] = useState(false)
  const [scannedData, setScannedData] = useState('')
  const [selectedClass, setSelectedClass] = useState('')
  const [scanResult, setScanResult] = useState<{type: 'success' | 'error', message: string} | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const qrScannerRef = useRef<QrScanner | null>(null)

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

  // Generate QR code for student/teacher digital ID
  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const qrData = JSON.stringify({
          id: userId,
          name: userName,
          role: userRole,
          timestamp: new Date().toISOString()
        })
        const dataUrl = await QRCode.toDataURL(qrData, {
          width: 200,
          margin: 2,
          color: {
            dark: '#166534', // Primary green
            light: '#FFFFFF'
          }
        })
        setQrCodeDataUrl(dataUrl)
      } catch (error) {
        console.error('Error generating QR code:', error)
      }
    }

    if ((userRole === 'student' || userRole === 'teacher') && userId) {
      generateQRCode()
    }
  }, [userRole, userId, userName])

  // QR Scanner functionality
  const startQrScanner = async () => {
    if (!videoRef.current) return

    try {
      qrScannerRef.current = new QrScanner(
        videoRef.current,
        (result) => {
          try {
            const data = JSON.parse(result.data)
            handleScanResult(data)
            stopQrScanner()
          } catch (error) {
            setScanResult({
              type: 'error',
              message: 'Invalid QR code format'
            })
          }
        },
        {
          highlightScanRegion: true,
          highlightCodeOutline: true,
        }
      )
      
      await qrScannerRef.current.start()
      setShowQrScanner(true)
    } catch (error) {
      console.error('Error starting QR scanner:', error)
      setScanResult({
        type: 'error',
        message: 'Camera access denied or not available'
      })
    }
  }

  const stopQrScanner = () => {
    if (qrScannerRef.current) {
      qrScannerRef.current.stop()
      qrScannerRef.current.destroy()
      qrScannerRef.current = null
    }
    setShowQrScanner(false)
  }

  const handleScanResult = (data: any) => {
    if (userRole === 'teacher') {
      // Teacher scanning student QR
      if (data.role === 'student') {
        setScanResult({
          type: 'success',
          message: `✅ Student ${data.name} marked present in ${selectedClass || 'selected class'}`
        })
        console.log('Student attendance marked:', data)
      } else {
        setScanResult({
          type: 'error',
          message: 'Please scan a student QR code'
        })
      }
    } else if (userRole === 'principal') {
      // Principal scanning teacher QR
      if (data.role === 'teacher') {
        setScanResult({
          type: 'success',
          message: `✅ Teacher ${data.name} marked present`
        })
        console.log('Teacher attendance marked:', data)
      } else {
        setScanResult({
          type: 'error',
          message: 'Please scan a teacher QR code'
        })
      }
    }
  }

  const downloadQRCode = () => {
    if (qrCodeDataUrl) {
      const link = document.createElement('a')
      link.download = `${userName.replace(/\s+/g, '_')}_QR_ID.png`
      link.href = qrCodeDataUrl
      link.click()
    }
  }

  const mockClasses = [
    'Mathematics - Grade 10A',
    'Physics - Grade 11B', 
    'Chemistry - Grade 12A',
    'Biology - Grade 9C',
    'English - Grade 10B'
  ]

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

      {/* QR Attendance Features */}
      {(userRole === 'student' || userRole === 'teacher') && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading">
              <QrCode className="h-5 w-5 text-primary" />
              My Digital ID
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center gap-4">
              {qrCodeDataUrl && (
                <div className="p-4 bg-white rounded-lg border-2 border-dashed border-primary/30">
                  <img 
                    src={qrCodeDataUrl} 
                    alt="Personal QR Code"
                    className="w-48 h-48"
                    data-testid="personal-qr-code"
                  />
                </div>
              )}
              <div className="text-center">
                <p className="font-medium text-primary">{userName}</p>
                <p className="text-sm text-muted-foreground capitalize">{userRole} • ID: {userId}</p>
              </div>
              <Button 
                variant="outline" 
                onClick={downloadQRCode}
                className="flex items-center gap-2"
                data-testid="button-download-qr"
              >
                <Download className="h-4 w-4" />
                Download QR Code
              </Button>
              <p className="text-xs text-muted-foreground text-center max-w-sm">
                {userRole === 'student' 
                  ? "Show this QR code to your teacher for attendance marking"
                  : "Show this QR code to the principal for attendance marking"
                }
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {(userRole === 'teacher' || userRole === 'principal') && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-heading">
              <Camera className="h-5 w-5 text-primary" />
              QR Scanner
              {userRole === 'teacher' && <Badge variant="secondary" className="ml-2">Students</Badge>}
              {userRole === 'principal' && <Badge variant="secondary" className="ml-2">Teachers</Badge>}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {userRole === 'teacher' && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Class:</label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger data-testid="select-class">
                      <SelectValue placeholder="Choose a class to mark attendance" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockClasses.map((className) => (
                        <SelectItem key={className} value={className}>
                          {className}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
              
              <div className="flex flex-col gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button 
                      onClick={startQrScanner}
                      className="flex items-center gap-2"
                      disabled={userRole === 'teacher' && !selectedClass}
                      data-testid="button-start-scanner"
                    >
                      <Camera className="h-4 w-4" />
                      Start QR Scanner
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>
                        {userRole === 'teacher' ? 'Scan Student QR Code' : 'Scan Teacher QR Code'}
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      {showQrScanner && (
                        <div className="relative">
                          <video
                            ref={videoRef}
                            className="w-full h-64 bg-black rounded-lg"
                            data-testid="qr-scanner-video"
                          />
                          <div className="absolute inset-0 border-2 border-primary border-dashed rounded-lg pointer-events-none" />
                        </div>
                      )}
                      
                      {scanResult && (
                        <div className={`p-3 rounded-lg border ${
                          scanResult.type === 'success' 
                            ? 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300'
                            : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300'
                        }`}>
                          <p className="text-sm font-medium" data-testid="scan-result">
                            {scanResult.message}
                          </p>
                        </div>
                      )}
                      
                      <div className="flex gap-2">
                        <Button 
                          variant="outline" 
                          onClick={stopQrScanner}
                          className="flex-1"
                          data-testid="button-stop-scanner"
                        >
                          Stop Scanner
                        </Button>
                        <Button 
                          onClick={() => {
                            setScanResult(null)
                            startQrScanner()
                          }}
                          className="flex-1"
                          data-testid="button-scan-again"
                        >
                          Scan Again
                        </Button>
                      </div>
                      
                      <p className="text-xs text-muted-foreground text-center">
                        {userRole === 'teacher' 
                          ? "Point camera at student's QR code to mark their attendance"
                          : "Point camera at teacher's QR code to mark their attendance"
                        }
                      </p>
                    </div>
                  </DialogContent>
                </Dialog>
                
                <div className="p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Quick Instructions:</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Ensure good lighting for scanning</li>
                    <li>• Hold device steady and point at QR code</li>
                    <li>• Wait for automatic detection and confirmation</li>
                    {userRole === 'teacher' && <li>• Select class before scanning</li>}
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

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