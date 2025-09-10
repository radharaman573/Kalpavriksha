import { GraduationCap, BookOpen, Users, Crown, TreePine, ChevronRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import logoImage from "@assets/Kalpavriksha (1)_1757539647887.png"

interface RoleOption {
  id: 'student' | 'teacher' | 'parent' | 'principal'
  title: string
  description: string
  icon: JSX.Element
  color: string
  features: string[]
}

interface RoleSelectorProps {
  onRoleSelect?: (role: 'student' | 'teacher' | 'parent' | 'principal') => void
}

export default function RoleSelector({ onRoleSelect }: RoleSelectorProps) {
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | 'parent' | 'principal' | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const roleOptions: RoleOption[] = [
    {
      id: 'student',
      title: 'Student',
      description: 'Access your courses, track progress, and grow your knowledge tree',
      icon: <GraduationCap className="h-8 w-8" />,
      color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300 border-green-200 dark:border-green-800',
      features: ['View attendance', 'Track curriculum progress', 'Earn achievements', 'Growth tree visualization']
    },
    {
      id: 'teacher',
      title: 'Teacher',
      description: 'Manage classes, track student progress, and share knowledge',
      icon: <BookOpen className="h-8 w-8" />,
      color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300 border-blue-200 dark:border-blue-800',
      features: ['Mark attendance', 'Manage curriculum', 'Create announcements', 'Student analytics']
    },
    {
      id: 'parent',
      title: 'Parent',
      description: 'Monitor your child\'s progress and stay connected with school',
      icon: <Users className="h-8 w-8" />,
      color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300 border-purple-200 dark:border-purple-800',
      features: ['View child progress', 'Receive notifications', 'Communicate with teachers', 'Growth tracking']
    },
    {
      id: 'principal',
      title: 'Principal',
      description: 'Oversee school operations, manage staff, and track overall performance',
      icon: <Crown className="h-8 w-8" />,
      color: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300 border-amber-200 dark:border-amber-800',
      features: ['School analytics', 'Staff management', 'Performance tracking', 'Administrative tools']
    }
  ]

  const handleRoleClick = (role: 'student' | 'teacher' | 'parent' | 'principal') => {
    setSelectedRole(role)
    setIsAnimating(true)
    
    setTimeout(() => {
      setIsAnimating(false)
      if (onRoleSelect) {
        onRoleSelect(role)
      }
      console.log('Role selected:', role)
    }, 1000)
  }

  if (isAnimating && selectedRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="text-center space-y-4">
          <div className="w-24 h-24 mx-auto relative">
            <img 
              src={logoImage} 
              alt="Kalpavriksha Logo" 
              className="w-full h-full object-contain animate-pulse"
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-heading font-semibold text-primary">
              Welcome, {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}!
            </h2>
            <p className="text-muted-foreground">Setting up your personalized dashboard...</p>
          </div>
          <div className="w-12 h-1 bg-primary/20 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-primary rounded-full animate-pulse w-full" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-24 h-24 mx-auto mb-6">
            <img 
              src={logoImage} 
              alt="Kalpavriksha Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">
            Welcome to Kalpavriksha
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
            Your comprehensive education management platform that grows with you
          </p>
          <p className="text-sm text-muted-foreground">
            Select your role to get started with your personalized experience
          </p>
        </div>

        {/* Role Selection Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {roleOptions.map((role) => (
            <Card 
              key={role.id}
              className={`cursor-pointer transition-all duration-300 hover-elevate active-elevate-2 transform hover:scale-105 ${
                selectedRole === role.id ? role.color : 'hover:shadow-lg'
              }`}
              onClick={() => handleRoleClick(role.id)}
              data-testid={`role-card-${role.id}`}
            >
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                  selectedRole === role.id ? 'bg-background/80' : 'bg-primary/10'
                }`}>
                  <div className="text-primary">
                    {role.icon}
                  </div>
                </div>
                
                <CardTitle className="font-heading text-xl mb-2">
                  {role.title}
                </CardTitle>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {role.description}
                </p>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-2 mb-4">
                  {role.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  className="w-full"
                  variant={selectedRole === role.id ? "default" : "outline"}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRoleClick(role.id)
                  }}
                  data-testid={`button-select-${role.id}`}
                >
                  Select {role.title}
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-12 space-y-2">
          <p className="text-sm text-muted-foreground">
            Join thousands of students, teachers, and families growing together
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <TreePine className="h-3 w-3" />
              Gamified Learning
            </span>
            <span>•</span>
            <span>Real-time Progress</span>
            <span>•</span>
            <span>Seamless Communication</span>
          </div>
        </div>
      </div>
    </div>
  )
}