import { Megaphone, Clock, Pin, User, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useState } from "react"
import { format, isToday, formatDistanceToNow } from "date-fns"

interface Announcement {
  id: string
  title: string
  content: string
  type: 'general' | 'urgent' | 'exam' | 'event' | 'assignment'
  author: string
  authorRole: 'teacher' | 'principal' | 'admin'
  authorAvatar?: string
  date: string
  isPinned?: boolean
  targetAudience: 'all' | 'students' | 'teachers' | 'parents'
  readStatus?: boolean
}

interface AnnouncementCardProps {
  announcement: Announcement
  onMarkAsRead?: (id: string) => void
  onViewDetails?: (id: string) => void
}

export default function AnnouncementCard({ 
  announcement, 
  onMarkAsRead, 
  onViewDetails 
}: AnnouncementCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'urgent': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      case 'exam': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
      case 'event': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'assignment': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
      default: return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'urgent': return '🚨'
      case 'exam': return '📝'
      case 'event': return '🎆'
      case 'assignment': return '📚'
      default: return '📬'
    }
  }

  const handleCardClick = () => {
    if (!announcement.readStatus && onMarkAsRead) {
      onMarkAsRead(announcement.id)
    }
    setIsExpanded(!isExpanded)
    console.log('Announcement clicked:', announcement.title)
  }

  const timeAgo = formatDistanceToNow(new Date(announcement.date), { addSuffix: true })
  const isRecent = isToday(new Date(announcement.date))

  return (
    <Card 
      className={`cursor-pointer transition-all duration-200 hover-elevate ${
        !announcement.readStatus ? 'border-primary/50 bg-primary/5' : ''
      } ${
        announcement.isPinned ? 'border-amber-300 bg-amber-50/50 dark:bg-amber-900/10' : ''
      }`}
      onClick={handleCardClick}
      data-testid={`announcement-card-${announcement.id}`}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              {announcement.isPinned && (
                <Pin className="h-4 w-4 text-amber-600 flex-shrink-0" />
              )}
              <Badge variant="secondary" className={getTypeColor(announcement.type)}>
                {getTypeIcon(announcement.type)} {announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}
              </Badge>
              {isRecent && (
                <Badge variant="outline" className="text-xs">
                  New
                </Badge>
              )}
            </div>
            
            <CardTitle className="text-base font-heading leading-tight">
              {announcement.title}
            </CardTitle>
            
            <div className="flex items-center gap-3 mt-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Avatar className="h-5 w-5">
                  <AvatarImage src={announcement.authorAvatar} alt={announcement.author} />
                  <AvatarFallback className="text-xs">
                    {announcement.author.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="capitalize">{announcement.authorRole}</span>
              </div>
              
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span className="text-xs">{timeAgo}</span>
              </div>
            </div>
          </div>
          
          <ChevronRight className={`h-4 w-4 text-muted-foreground transition-transform ${
            isExpanded ? 'rotate-90' : ''
          }`} />
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className={`text-sm text-muted-foreground transition-all duration-200 ${
          isExpanded ? 'max-h-96 opacity-100' : 'max-h-16 opacity-75'
        } overflow-hidden`}>
          <p className={isExpanded ? '' : 'line-clamp-3'}>
            {announcement.content}
          </p>
        </div>
        
        {isExpanded && (
          <div className="flex items-center justify-between mt-4 pt-3 border-t">
            <Badge variant="outline" className="text-xs">
              For: {announcement.targetAudience}
            </Badge>
            
            <div className="flex gap-2">
              {onViewDetails && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={(e) => {
                    e.stopPropagation()
                    onViewDetails(announcement.id)
                  }}
                  data-testid={`button-view-details-${announcement.id}`}
                >
                  View Details
                </Button>
              )}
              
              {!announcement.readStatus && onMarkAsRead && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation()
                    onMarkAsRead(announcement.id)
                  }}
                  data-testid={`button-mark-read-${announcement.id}`}
                >
                  Mark as Read
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}