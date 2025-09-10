import { 
  Home, TreePine, Calendar, BookOpen, Megaphone, Award, 
  Users, BarChart3, Settings, HelpCircle, LogOut, User, 
  FileText, Bell, MessageCircle, Target, Leaf
} from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import logoImage from "@assets/Kalpavriksha (1)_1757539647887.png"

interface MenuItem {
  title: string
  url: string
  icon: any
  badge?: string
  active?: boolean
}

interface MenuGroup {
  title: string
  items: MenuItem[]
}

interface AppSidebarProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
  userName: string
  userAvatar?: string
  treeLevel?: number
  currentPoints?: number
}

export default function AppSidebar({ 
  userRole, 
  userName, 
  userAvatar,
  treeLevel = 4,
  currentPoints = 1247
}: AppSidebarProps) {
  const [activeSection, setActiveSection] = useState('dashboard')

  // Define menu items based on user role
  const getMenuGroups = (): MenuGroup[] => {
    const commonItems: MenuItem[] = [
      { title: "Dashboard", url: "/", icon: Home, active: activeSection === 'dashboard' },
      { title: "Growth Tree", url: "/growth", icon: TreePine, badge: `L${treeLevel}`, active: activeSection === 'growth' },
    ]

    const studentItems: MenuItem[] = [
      ...commonItems,
      { title: "Attendance", url: "/attendance", icon: Calendar, active: activeSection === 'attendance' },
      { title: "Curriculum", url: "/curriculum", icon: BookOpen, active: activeSection === 'curriculum' },
      { title: "Announcements", url: "/announcements", icon: Megaphone, badge: "3", active: activeSection === 'announcements' },
      { title: "Achievements", url: "/achievements", icon: Award, active: activeSection === 'achievements' },
      { title: "E-Library", url: "/library", icon: FileText, active: activeSection === 'library' },
    ]

    const teacherItems: MenuItem[] = [
      ...commonItems,
      { title: "My Classes", url: "/classes", icon: Users, active: activeSection === 'classes' },
      { title: "Attendance", url: "/attendance", icon: Calendar, active: activeSection === 'attendance' },
      { title: "Curriculum", url: "/curriculum", icon: BookOpen, active: activeSection === 'curriculum' },
      { title: "Announcements", url: "/announcements", icon: Megaphone, active: activeSection === 'announcements' },
      { title: "Analytics", url: "/analytics", icon: BarChart3, active: activeSection === 'analytics' },
    ]

    const parentItems: MenuItem[] = [
      ...commonItems,
      { title: "Child Progress", url: "/child-progress", icon: BarChart3, active: activeSection === 'child-progress' },
      { title: "Attendance", url: "/attendance", icon: Calendar, active: activeSection === 'attendance' },
      { title: "Announcements", url: "/announcements", icon: Bell, badge: "2", active: activeSection === 'announcements' },
      { title: "Messages", url: "/messages", icon: MessageCircle, active: activeSection === 'messages' },
      { title: "Resources", url: "/resources", icon: FileText, active: activeSection === 'resources' },
    ]

    const principalItems: MenuItem[] = [
      ...commonItems,
      { title: "School Analytics", url: "/analytics", icon: BarChart3, active: activeSection === 'analytics' },
      { title: "Staff Management", url: "/staff", icon: Users, active: activeSection === 'staff' },
      { title: "Announcements", url: "/announcements", icon: Megaphone, active: activeSection === 'announcements' },
      { title: "Performance", url: "/performance", icon: Target, active: activeSection === 'performance' },
    ]

    const roleMenus = {
      student: studentItems,
      teacher: teacherItems,
      parent: parentItems,
      principal: principalItems
    }

    return [
      {
        title: "Main Navigation",
        items: roleMenus[userRole]
      },
      {
        title: "Account",
        items: [
          { title: "Profile", url: "/profile", icon: User, active: activeSection === 'profile' },
          { title: "Settings", url: "/settings", icon: Settings, active: activeSection === 'settings' },
          { title: "Help", url: "/help", icon: HelpCircle, active: activeSection === 'help' },
        ]
      }
    ]
  }

  const handleMenuClick = (url: string, title: string) => {
    setActiveSection(title.toLowerCase().replace(' ', '-'))
    console.log('Navigating to:', url, title)
  }

  const roleColors = {
    student: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    teacher: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    parent: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    principal: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300"
  }

  return (
    <Sidebar variant="inset">
      <SidebarHeader>
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-10 h-10">
            <img 
              src={logoImage} 
              alt="Kalpavriksha Logo" 
              className="w-full h-full object-contain"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-heading font-semibold text-lg tracking-tight truncate">
              Kalpavriksha
            </h2>
            <p className="text-xs text-muted-foreground capitalize">
              {userRole} Portal
            </p>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        {/* User Info Card */}
        <SidebarGroup>
          <div className="px-3 py-2">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-sidebar-accent/50">
              <Avatar className="h-10 w-10">
                <AvatarImage src={userAvatar} alt={userName} />
                <AvatarFallback>
                  {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{userName}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className={`${roleColors[userRole]} text-xs`}>
                    {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
                  </Badge>
                  {(userRole === 'student' || userRole === 'teacher') && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Leaf className="h-3 w-3 text-green-500" />
                      <span>{currentPoints}pts</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </SidebarGroup>

        {/* Navigation Menu */}
        {getMenuGroups().map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton 
                      asChild
                      data-active={item.active}
                      className={item.active ? "bg-sidebar-accent text-sidebar-accent-foreground" : ""}
                    >
                      <a 
                        href={item.url}
                        onClick={(e) => {
                          e.preventDefault()
                          handleMenuClick(item.url, item.title)
                        }}
                        data-testid={`nav-${item.title.toLowerCase().replace(' ', '-')}`}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {item.badge && (
                          <Badge 
                            variant="secondary" 
                            className="ml-auto h-5 w-5 flex items-center justify-center text-xs p-0"
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </a>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <LogOut className="h-4 w-4" />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      
      <SidebarRail />
    </Sidebar>
  )
}