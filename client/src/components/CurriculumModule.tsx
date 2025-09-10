import { BookOpen, CheckCircle, Clock, FileText, Play, Users, Award } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import { format } from "date-fns"

interface CurriculumItem {
  id: string
  title: string
  type: 'lesson' | 'assignment' | 'quiz' | 'project' | 'resource'
  description: string
  completed: boolean
  dueDate?: string
  estimatedTime?: number
  points?: number
  difficulty: 'easy' | 'medium' | 'hard'
}

interface CurriculumModuleProps {
  title: string
  subject: string
  description: string
  items: CurriculumItem[]
  progress: number
  totalPoints: number
  earnedPoints: number
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
  onItemClick?: (itemId: string, itemType: string) => void
  onStartModule?: () => void
}

export default function CurriculumModule({
  title,
  subject,
  description,
  items,
  progress,
  totalPoints,
  earnedPoints,
  userRole,
  onItemClick,
  onStartModule
}: CurriculumModuleProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'lesson': return <Play className="h-4 w-4" />
      case 'assignment': return <FileText className="h-4 w-4" />
      case 'quiz': return <CheckCircle className="h-4 w-4" />
      case 'project': return <Users className="h-4 w-4" />
      case 'resource': return <BookOpen className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'lesson': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'assignment': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
      case 'quiz': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'project': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
      case 'resource': return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400'
      case 'medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'hard': return 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const completedItems = items.filter(item => item.completed).length
  const upcomingDeadlines = items.filter(item => 
    !item.completed && item.dueDate && new Date(item.dueDate) > new Date()
  ).sort((a, b) => new Date(a.dueDate!).getTime() - new Date(b.dueDate!).getTime())

  return (
    <Card className="hover-elevate transition-all duration-200">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="text-xs">
                {subject}
              </Badge>
              <Badge variant="outline" className="text-xs">
                {completedItems}/{items.length} completed
              </Badge>
            </div>
            
            <CardTitle className="font-heading mb-2">{title}</CardTitle>
            <p className="text-sm text-muted-foreground mb-3">{description}</p>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{earnedPoints}/{totalPoints} points earned</span>
                {upcomingDeadlines.length > 0 && (
                  <span className="flex items-center gap-1 text-amber-600">
                    <Clock className="h-3 w-3" />
                    Next due: {format(new Date(upcomingDeadlines[0].dueDate!), 'MMM dd')}
                  </span>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            {progress < 100 && userRole === 'student' && (
              <Button 
                onClick={onStartModule}
                size="sm"
                data-testid="button-start-module"
              >
                {progress === 0 ? 'Start' : 'Continue'}
              </Button>
            )}
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setIsExpanded(!isExpanded)}
              data-testid="button-toggle-details"
            >
              {isExpanded ? 'Hide' : 'Show'} Details
            </Button>
          </div>
        </div>
      </CardHeader>
      
      {isExpanded && (
        <CardContent className="pt-0 border-t">
          <div className="space-y-3">
            <h4 className="font-medium text-sm flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Module Contents
            </h4>
            
            {items.map((item, index) => (
              <div 
                key={item.id}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors hover:bg-muted/50 ${
                  item.completed ? 'bg-green-50/50 border-green-200 dark:bg-green-900/10 dark:border-green-800' : 'bg-background'
                }`}
                onClick={() => onItemClick?.(item.id, item.type)}
                data-testid={`curriculum-item-${item.id}`}
              >
                <div className={`p-2 rounded-full ${
                  item.completed ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' : 'bg-muted text-muted-foreground'
                }`}>
                  {item.completed ? (
                    <CheckCircle className="h-4 w-4" />
                  ) : (
                    getTypeIcon(item.type)
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="outline" className={getTypeColor(item.type)}>
                      {item.type}
                    </Badge>
                    <Badge variant="outline" className={getDifficultyColor(item.difficulty)}>
                      {item.difficulty}
                    </Badge>
                    {item.points && (
                      <Badge variant="outline" className="text-xs">
                        <Award className="h-3 w-3 mr-1" />
                        {item.points}pts
                      </Badge>
                    )}
                  </div>
                  
                  <p className="font-medium text-sm truncate">{item.title}</p>
                  <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                  
                  <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                    {item.estimatedTime && (
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {item.estimatedTime} min
                      </span>
                    )}
                    {item.dueDate && (
                      <span className={`flex items-center gap-1 ${
                        new Date(item.dueDate) < new Date() ? 'text-red-500' : ''
                      }`}>
                        Due: {format(new Date(item.dueDate), 'MMM dd')}
                      </span>
                    )}
                  </div>
                </div>
                
                {item.completed && (
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                    ✓ Done
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  )
}