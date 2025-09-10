import { TreePine, Award, Target, TrendingUp, Leaf, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import treeImage from "@assets/generated_images/Growth_tree_dashboard_illustration_d51cbdae.png"

interface GrowthTreeProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
  userName: string
  attendanceRate: number
  curriculumCompletion: number
  achievements: Array<{
    id: string
    name: string
    description: string
    icon: string
    earned: boolean
    progress?: number
  }>
  treeLevel: number
  totalPoints: number
}

export default function GrowthTreeDashboard({
  userRole,
  userName,
  attendanceRate,
  curriculumCompletion,
  achievements,
  treeLevel,
  totalPoints
}: GrowthTreeProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<string | null>(null)

  const getTreeGrowthStage = () => {
    if (treeLevel < 3) return "Seedling 🌱"
    if (treeLevel < 6) return "Sapling 🌿"
    if (treeLevel < 10) return "Growing Tree 🌳"
    return "Mighty Oak 🌳"
  }

  const getMotivationalMessage = () => {
    const messages = {
      student: "Keep growing, ${userName}! Every day brings new learning opportunities.",
      teacher: "Your dedication is cultivating bright futures, ${userName}!",
      parent: "Supporting your child's growth journey with ${userName}.",
      principal: "Leading the way in educational excellence, ${userName}!"
    }
    return messages[userRole].replace('${userName}', userName.split(' ')[0])
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Main Growth Tree Visualization */}
      <Card className="md:col-span-2 lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading">
            <TreePine className="h-5 w-5 text-primary" />
            Your Growth Tree - {getTreeGrowthStage()}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="relative">
              <img 
                src={treeImage} 
                alt="Growth Tree" 
                className="w-64 h-40 object-cover rounded-lg"
              />
              <div className="absolute top-2 right-2">
                <Badge variant="secondary" className="bg-primary/20 text-primary font-semibold">
                  Level {treeLevel}
                </Badge>
              </div>
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="text-center lg:text-left">
                <p className="text-lg font-accent font-medium text-primary">
                  {getMotivationalMessage()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {totalPoints} growth points earned
                </p>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Attendance Rate</span>
                    <span className="text-sm text-muted-foreground">{attendanceRate}%</span>
                  </div>
                  <Progress value={attendanceRate} className="h-2" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Curriculum Progress</span>
                    <span className="text-sm text-muted-foreground">{curriculumCompletion}%</span>
                  </div>
                  <Progress value={curriculumCompletion} className="h-2" />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Achievement Showcase */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading">
            <Award className="h-5 w-5 text-amber-500" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {achievements.slice(0, 4).map((achievement) => (
              <div 
                key={achievement.id} 
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                  achievement.earned ? 'bg-primary/10 hover:bg-primary/20' : 'bg-muted/50 hover:bg-muted'
                }`}
                onClick={() => setSelectedAchievement(
                  selectedAchievement === achievement.id ? null : achievement.id
                )}
                data-testid={`achievement-${achievement.id}`}
              >
                <div className={`p-2 rounded-full ${
                  achievement.earned ? 'bg-primary/20' : 'bg-muted'
                }`}>
                  {achievement.icon === 'leaf' && <Leaf className="h-4 w-4" />}
                  {achievement.icon === 'star' && <Star className="h-4 w-4" />}
                  {achievement.icon === 'target' && <Target className="h-4 w-4" />}
                  {achievement.icon === 'trend' && <TrendingUp className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{achievement.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{achievement.description}</p>
                  {achievement.progress !== undefined && (
                    <Progress value={achievement.progress} className="h-1 mt-1" />
                  )}
                </div>
                {achievement.earned && (
                  <Badge variant="secondary" className="text-xs">
                    ✓
                  </Badge>
                )}
              </div>
            ))}
            
            <div className="text-center pt-2">
              <p className="text-xs text-muted-foreground">
                {achievements.filter(a => a.earned).length} of {achievements.length} unlocked
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}