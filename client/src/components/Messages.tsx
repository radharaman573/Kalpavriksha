import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  MessageSquare, Send, Search, Filter, Clock, 
  Check, CheckCheck, Star, Paperclip, Phone, Video
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { format } from "date-fns"

interface Message {
  id: string
  senderId: string
  senderName: string
  senderRole: 'student' | 'teacher' | 'parent' | 'principal'
  senderAvatar?: string
  receiverId: string
  subject: string
  content: string
  timestamp: string
  isRead: boolean
  isImportant: boolean
  type: 'individual' | 'group' | 'announcement'
  attachments?: string[]
}

interface Conversation {
  id: string
  participants: Array<{
    id: string
    name: string
    role: string
    avatar?: string
  }>
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  isGroup: boolean
}

interface MessagesProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
  currentUserId: string
}

export default function Messages({ userRole, currentUserId = 'current-user' }: MessagesProps) {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [messageFilter, setMessageFilter] = useState('all')
  const [showCompose, setShowCompose] = useState(false)

  // Mock conversations data
  const conversations: Conversation[] = [
    {
      id: '1',
      participants: [
        { id: 'teacher-1', name: 'Dr. Emily Chen', role: 'Mathematics Teacher', avatar: '' }
      ],
      lastMessage: 'Your assignment submission was excellent! Keep up the good work.',
      lastMessageTime: '2024-01-16T14:30:00Z',
      unreadCount: 0,
      isGroup: false
    },
    {
      id: '2',
      participants: [
        { id: 'parent-1', name: 'Sarah Mitchell', role: 'Parent', avatar: '' }
      ],
      lastMessage: 'Thanks for the update on Alex\'s progress. We appreciate your support.',
      lastMessageTime: '2024-01-16T13:15:00Z',
      unreadCount: 2,
      isGroup: false
    },
    {
      id: '3',
      participants: [
        { id: 'principal-1', name: 'Dr. Robert Williams', role: 'Principal', avatar: '' },
        { id: 'teacher-2', name: 'Prof. Michael Singh', role: 'Science Teacher', avatar: '' }
      ],
      lastMessage: 'Science Fair preparations are going well. All participants are ready.',
      lastMessageTime: '2024-01-16T12:45:00Z',
      unreadCount: 1,
      isGroup: true
    }
  ]

  // Mock messages for selected conversation
  const messages: Message[] = [
    {
      id: '1',
      senderId: 'teacher-1',
      senderName: 'Dr. Emily Chen',
      senderRole: 'teacher',
      receiverId: currentUserId,
      subject: 'Assignment Feedback',
      content: 'Hello Alex! I wanted to let you know that your mathematics assignment was outstanding. Your approach to solving the calculus problems was very methodical.',
      timestamp: '2024-01-16T14:25:00Z',
      isRead: true,
      isImportant: false,
      type: 'individual'
    },
    {
      id: '2',
      senderId: currentUserId,
      senderName: 'Alex Johnson',
      senderRole: 'student',
      receiverId: 'teacher-1',
      subject: 'Assignment Feedback',
      content: 'Thank you so much, Dr. Chen! I really enjoyed working on those problems. Could you suggest some additional practice materials?',
      timestamp: '2024-01-16T14:27:00Z',
      isRead: true,
      isImportant: false,
      type: 'individual'
    },
    {
      id: '3',
      senderId: 'teacher-1',
      senderName: 'Dr. Emily Chen',
      senderRole: 'teacher',
      receiverId: currentUserId,
      subject: 'Assignment Feedback',
      content: 'Absolutely! I\'ll share some advanced problem sets from our digital library. They should help you prepare for the upcoming exams.',
      timestamp: '2024-01-16T14:30:00Z',
      isRead: false,
      isImportant: false,
      type: 'individual',
      attachments: ['Advanced_Calculus_Problems.pdf']
    }
  ]

  const filteredConversations = conversations.filter(conv => {
    if (!searchTerm) return true
    const searchLower = searchTerm.toLowerCase()
    return conv.participants.some(p => p.name.toLowerCase().includes(searchLower)) ||
           conv.lastMessage.toLowerCase().includes(searchLower)
  })

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'student': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
      case 'teacher': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300'
      case 'parent': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300'
      case 'principal': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const sendMessage = () => {
    if (!newMessage.trim()) return
    console.log('Sending message:', newMessage)
    setNewMessage('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex h-[600px] border rounded-lg overflow-hidden">
      {/* Conversations Sidebar */}
      <div className="w-1/3 border-r bg-muted/30">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-heading font-semibold">Messages</h2>
            <Button 
              size="sm" 
              onClick={() => setShowCompose(true)}
              data-testid="button-compose-message"
            >
              <MessageSquare className="h-4 w-4 mr-1" />
              New
            </Button>
          </div>
          
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search conversations..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              data-testid="input-search-messages"
            />
          </div>
          
          <Select value={messageFilter} onValueChange={setMessageFilter}>
            <SelectTrigger>
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Messages</SelectItem>
              <SelectItem value="unread">Unread</SelectItem>
              <SelectItem value="important">Important</SelectItem>
              <SelectItem value="group">Group Messages</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="overflow-y-auto h-full">
          {filteredConversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors ${
                selectedConversation === conversation.id ? 'bg-primary/10 border-r-4 border-r-primary' : ''
              }`}
              onClick={() => setSelectedConversation(conversation.id)}
              data-testid={`conversation-${conversation.id}`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  {conversation.participants.length === 1 ? (
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.participants[0].avatar} />
                      <AvatarFallback>
                        {conversation.participants[0].name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <MessageSquare className="h-5 w-5 text-primary" />
                    </div>
                  )}
                  {conversation.unreadCount > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs p-0"
                    >
                      {conversation.unreadCount}
                    </Badge>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-sm truncate">
                      {conversation.participants.length === 1 
                        ? conversation.participants[0].name
                        : `Group (${conversation.participants.length})`}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(conversation.lastMessageTime), 'HH:mm')}
                    </span>
                  </div>
                  
                  {conversation.participants.length === 1 && (
                    <p className="text-xs text-muted-foreground mb-1">
                      {conversation.participants[0].role}
                    </p>
                  )}
                  
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {conversation.lastMessage}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Message Content Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Message Header */}
            <div className="p-4 border-b bg-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>EC</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Dr. Emily Chen</p>
                    <p className="text-sm text-muted-foreground">Mathematics Teacher</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Star className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${
                    message.senderId === currentUserId ? 'flex-row-reverse' : ''
                  }`}
                >
                  <Avatar className="h-8 w-8 flex-shrink-0">
                    <AvatarFallback>
                      {message.senderName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className={`max-w-[70%] ${
                    message.senderId === currentUserId ? 'text-right' : ''
                  }`}>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium">{message.senderName}</p>
                      <Badge variant="outline" className={getRoleColor(message.senderRole)}>
                        {message.senderRole}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {format(new Date(message.timestamp), 'HH:mm')}
                      </span>
                    </div>
                    
                    <div className={`p-3 rounded-lg ${
                      message.senderId === currentUserId 
                        ? 'bg-primary text-primary-foreground ml-auto' 
                        : 'bg-muted'
                    }`}>
                      <p className="text-sm">{message.content}</p>
                      
                      {message.attachments && message.attachments.length > 0 && (
                        <div className="mt-2 pt-2 border-t border-muted-foreground/20">
                          {message.attachments.map((attachment, index) => (
                            <div key={index} className="flex items-center gap-2 text-xs">
                              <Paperclip className="h-3 w-3" />
                              <span>{attachment}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1 mt-1 justify-end">
                      {message.senderId === currentUserId && (
                        <div className="flex items-center">
                          {message.isRead ? (
                            <CheckCheck className="h-3 w-3 text-blue-500" />
                          ) : (
                            <Check className="h-3 w-3 text-muted-foreground" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="min-h-[60px] resize-none"
                  data-testid="textarea-new-message"
                />
                <Button 
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-heading font-semibold mb-2">Select a conversation</h3>
              <p className="text-muted-foreground">
                Choose a conversation from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}