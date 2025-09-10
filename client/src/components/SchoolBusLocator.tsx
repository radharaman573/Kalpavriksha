import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  MapPin, Clock, Users, Navigation, AlertCircle, CheckCircle, 
  Phone, MessageSquare, RefreshCw, Search, Filter
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BusLocation {
  id: string
  busNumber: string
  driverName: string
  driverPhone: string
  currentLocation: string
  nextStop: string
  studentsOnBoard: number
  capacity: number
  status: 'on-route' | 'at-stop' | 'delayed' | 'arrived'
  estimatedArrival: string
  route: string
  lastUpdated: string
  coordinates: { lat: number; lng: number }
}

interface SchoolBusLocatorProps {
  userRole: 'parent' | 'principal' | 'student' | 'teacher'
}

export default function SchoolBusLocator({ userRole }: SchoolBusLocatorProps) {
  const [buses, setBuses] = useState<BusLocation[]>([])
  const [selectedBus, setSelectedBus] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(false)

  // Mock data for demonstration
  useEffect(() => {
    const mockBuses: BusLocation[] = [
      {
        id: '1',
        busNumber: 'KV-001',
        driverName: 'Rajesh Kumar',
        driverPhone: '+91 98765 43210',
        currentLocation: 'Green Park, Main Road',
        nextStop: 'City Center',
        studentsOnBoard: 28,
        capacity: 35,
        status: 'on-route',
        estimatedArrival: '15:30',
        route: 'Route A - North District',
        lastUpdated: '2 min ago',
        coordinates: { lat: 28.5355, lng: 77.2010 }
      },
      {
        id: '2',
        busNumber: 'KV-002',
        driverName: 'Priya Sharma',
        driverPhone: '+91 98765 43211',
        currentLocation: 'School Parking',
        nextStop: 'Riverside Colony',
        studentsOnBoard: 0,
        capacity: 40,
        status: 'arrived',
        estimatedArrival: '16:00',
        route: 'Route B - South District',
        lastUpdated: '1 min ago',
        coordinates: { lat: 28.5245, lng: 77.1855 }
      },
      {
        id: '3',
        busNumber: 'KV-003',
        driverName: 'Amit Singh',
        driverPhone: '+91 98765 43212',
        currentLocation: 'Traffic Signal, MG Road',
        nextStop: 'Metro Station',
        studentsOnBoard: 22,
        capacity: 35,
        status: 'delayed',
        estimatedArrival: '15:45',
        route: 'Route C - East District',
        lastUpdated: '3 min ago',
        coordinates: { lat: 28.5421, lng: 77.2085 }
      },
      {
        id: '4',
        busNumber: 'KV-004',
        driverName: 'Sunita Devi',
        driverPhone: '+91 98765 43213',
        currentLocation: 'Nehru Park Stop',
        nextStop: 'Shopping Complex',
        studentsOnBoard: 31,
        capacity: 35,
        status: 'at-stop',
        estimatedArrival: '15:35',
        route: 'Route D - West District',
        lastUpdated: '1 min ago',
        coordinates: { lat: 28.5289, lng: 77.1943 }
      }
    ]
    setBuses(mockBuses)
  }, [])

  const filteredBuses = buses.filter(bus => {
    const matchesSearch = bus.busNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bus.route.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bus.driverName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || bus.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on-route': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'at-stop': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
      case 'delayed': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      case 'arrived': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'on-route': return <Navigation className="h-4 w-4" />
      case 'at-stop': return <MapPin className="h-4 w-4" />
      case 'delayed': return <AlertCircle className="h-4 w-4" />
      case 'arrived': return <CheckCircle className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const refreshData = () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      console.log('Bus data refreshed')
      setIsLoading(false)
    }, 2000)
  }

  const contactDriver = (phone: string, busNumber: string) => {
    console.log(`Contacting driver of bus ${busNumber} at ${phone}`)
    // In a real app, this would open phone dialer or messaging app
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-semibold text-primary mb-2">
            School Bus Locator
          </h2>
          <p className="text-muted-foreground">
            {userRole === 'parent' && "Track your child's school bus in real-time"}
            {userRole === 'principal' && "Monitor all school buses and routes"}
            {userRole === 'teacher' && "View bus schedules and student transportation"}
            {userRole === 'student' && "Check your bus location and arrival time"}
          </p>
        </div>
        <Button
          onClick={refreshData}
          disabled={isLoading}
          data-testid="button-refresh-buses"
          className="flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by bus number, route, or driver name..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="input-search-buses"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Buses</SelectItem>
            <SelectItem value="on-route">On Route</SelectItem>
            <SelectItem value="at-stop">At Stop</SelectItem>
            <SelectItem value="delayed">Delayed</SelectItem>
            <SelectItem value="arrived">Arrived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bus Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredBuses.map((bus) => (
          <Card 
            key={bus.id}
            className={`cursor-pointer transition-all duration-200 hover-elevate ${
              selectedBus === bus.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelectedBus(selectedBus === bus.id ? null : bus.id)}
            data-testid={`bus-card-${bus.id}`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg font-heading flex items-center gap-2">
                    🚌 {bus.busNumber}
                    <Badge variant="outline" className={getStatusColor(bus.status)}>
                      {getStatusIcon(bus.status)}
                      <span className="ml-1 capitalize">{bus.status.replace('-', ' ')}</span>
                    </Badge>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{bus.route}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-muted-foreground" />
                  <span>{bus.studentsOnBoard}/{bus.capacity}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>ETA: {bus.estimatedArrival}</span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className="h-4 w-4 text-green-600" />
                    <span className="font-medium text-sm">Current Location</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{bus.currentLocation}</p>
                </div>
                
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Navigation className="h-4 w-4 text-blue-600" />
                    <span className="font-medium text-sm">Next Stop</span>
                  </div>
                  <p className="text-sm text-muted-foreground pl-6">{bus.nextStop}</p>
                </div>
                
                {selectedBus === bus.id && (
                  <div className="pt-3 border-t space-y-3">
                    <div>
                      <p className="font-medium text-sm mb-1">Driver: {bus.driverName}</p>
                      <p className="text-xs text-muted-foreground">Last updated: {bus.lastUpdated}</p>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          contactDriver(bus.driverPhone, bus.busNumber)
                        }}
                        data-testid={`button-call-driver-${bus.id}`}
                        className="flex-1"
                      >
                        <Phone className="h-3 w-3 mr-1" />
                        Call
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation()
                          console.log(`Messaging driver of bus ${bus.busNumber}`)
                        }}
                        data-testid={`button-message-driver-${bus.id}`}
                        className="flex-1"
                      >
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Message
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredBuses.length === 0 && (
        <Card className="p-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <MapPin className="h-12 w-12 text-muted-foreground" />
            <div>
              <h3 className="font-heading font-semibold mb-2">No buses found</h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== 'all' 
                  ? 'Try adjusting your search or filter criteria'
                  : 'No buses are currently active'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Quick Stats for Principal */}
      {userRole === 'principal' && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                <Navigation className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">On Route</p>
                <p className="text-xl font-bold">{buses.filter(b => b.status === 'on-route').length}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">At Stops</p>
                <p className="text-xl font-bold">{buses.filter(b => b.status === 'at-stop').length}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">Total Students</p>
                <p className="text-xl font-bold">{buses.reduce((sum, bus) => sum + bus.studentsOnBoard, 0)}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400">
                <AlertCircle className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">Delayed</p>
                <p className="text-xl font-bold">{buses.filter(b => b.status === 'delayed').length}</p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}