import AppSidebar from '../AppSidebar'
import { SidebarProvider } from '@/components/ui/sidebar'

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  }

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar 
          userRole="student"
          userName="Alex Johnson"
          treeLevel={4}
          currentPoints={1247}
        />
        <div className="flex-1 p-6 bg-background">
          <div className="text-center text-muted-foreground">
            <p>Sidebar navigation example</p>
            <p className="text-sm mt-2">Click on menu items to see navigation feedback</p>
          </div>
        </div>
      </div>
    </SidebarProvider>
  )
}