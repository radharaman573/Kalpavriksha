import AnnouncementCard from '../AnnouncementCard'

export default function AnnouncementCardExample() {
  // Mock announcement data
  const mockAnnouncement = {
    id: '1',
    title: 'Mid-Term Examination Schedule Released',
    content: 'The mid-term examination schedule for all classes has been released. Please check the detailed timetable on the curriculum section. Examinations will begin from March 15th and continue until March 22nd. All students are required to arrive 15 minutes before the scheduled exam time. Please bring your student ID and necessary stationery.',
    type: 'exam' as const,
    author: 'Dr. Sarah Williams',
    authorRole: 'principal' as const,
    date: '2024-01-16T09:30:00Z',
    isPinned: true,
    targetAudience: 'students' as const,
    readStatus: false
  }

  const handleMarkAsRead = (id: string) => {
    console.log('Marked announcement as read:', id)
  }

  const handleViewDetails = (id: string) => {
    console.log('View details for announcement:', id)
  }

  return (
    <div className="p-6 max-w-2xl">
      <AnnouncementCard 
        announcement={mockAnnouncement}
        onMarkAsRead={handleMarkAsRead}
        onViewDetails={handleViewDetails}
      />
    </div>
  )
}