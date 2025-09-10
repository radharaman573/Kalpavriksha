import GrowthTreeDashboard from '../GrowthTreeDashboard'

export default function GrowthTreeDashboardExample() {
  // Mock data for demonstration
  const mockAchievements = [
    {
      id: '1',
      name: 'Perfect Week',
      description: '100% attendance for a week',
      icon: 'star',
      earned: true
    },
    {
      id: '2', 
      name: 'Knowledge Seeker',
      description: 'Complete 5 curriculum modules',
      icon: 'target',
      earned: true
    },
    {
      id: '3',
      name: 'Rising Star',
      description: 'Maintain 90% attendance',
      icon: 'trend',
      earned: false,
      progress: 75
    },
    {
      id: '4',
      name: 'Green Thumb',
      description: 'Unlock your first tree level',
      icon: 'leaf',
      earned: false,
      progress: 45
    }
  ]

  return (
    <div className="p-6">
      <GrowthTreeDashboard 
        userRole="student"
        userName="Alex Johnson"
        attendanceRate={92}
        curriculumCompletion={78}
        achievements={mockAchievements}
        treeLevel={4}
        totalPoints={1247}
      />
    </div>
  )
}