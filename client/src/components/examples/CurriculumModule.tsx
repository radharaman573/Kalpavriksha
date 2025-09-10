import CurriculumModule from '../CurriculumModule'

export default function CurriculumModuleExample() {
  // Mock curriculum data
  const mockItems = [
    {
      id: '1',
      title: 'Introduction to Algebra',
      type: 'lesson' as const,
      description: 'Basic concepts and operations in algebra',
      completed: true,
      estimatedTime: 45,
      points: 100,
      difficulty: 'easy' as const
    },
    {
      id: '2',
      title: 'Linear Equations Practice',
      type: 'assignment' as const,
      description: 'Solve 10 linear equations with detailed steps',
      completed: true,
      dueDate: '2024-01-20T23:59:00Z',
      estimatedTime: 60,
      points: 150,
      difficulty: 'medium' as const
    },
    {
      id: '3',
      title: 'Quadratic Equations Quiz',
      type: 'quiz' as const,
      description: 'Test your understanding of quadratic equations',
      completed: false,
      dueDate: '2024-01-25T23:59:00Z',
      estimatedTime: 30,
      points: 200,
      difficulty: 'hard' as const
    },
    {
      id: '4',
      title: 'Group Project: Real-world Applications',
      type: 'project' as const,
      description: 'Apply algebraic concepts to solve real-world problems',
      completed: false,
      dueDate: '2024-02-01T23:59:00Z',
      estimatedTime: 120,
      points: 300,
      difficulty: 'hard' as const
    }
  ]

  const handleItemClick = (itemId: string, itemType: string) => {
    console.log('Clicked curriculum item:', itemId, itemType)
  }

  const handleStartModule = () => {
    console.log('Starting curriculum module')
  }

  return (
    <div className="p-6 max-w-4xl">
      <CurriculumModule 
        title="Algebra Fundamentals"
        subject="Mathematics"
        description="Master the fundamental concepts of algebra including linear and quadratic equations, functions, and real-world applications."
        items={mockItems}
        progress={50}
        totalPoints={750}
        earnedPoints={250}
        userRole="student"
        onItemClick={handleItemClick}
        onStartModule={handleStartModule}
      />
    </div>
  )
}