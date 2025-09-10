import { TreePine, Award, Target, TrendingUp, Leaf, Star } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"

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
  const [animationKey, setAnimationKey] = useState(0)

  // Trigger re-animation when level changes
  useEffect(() => {
    setAnimationKey(prev => prev + 1)
  }, [treeLevel])

  const getTreeGrowthStage = () => {
    if (treeLevel < 3) return "Seedling 🌱"
    if (treeLevel < 6) return "Sapling 🌿"
    if (treeLevel < 10) return "Growing Tree 🌳"
    return "Mighty Kalpavriksha 🌳"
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

  // Calculate tree characteristics based on level
  const treeHeight = Math.min(200 + (treeLevel * 10), 350)
  const branchCount = Math.min(2 + Math.floor(treeLevel / 2), 8)
  const fruitCount = achievements.filter(a => a.earned).length
  const butterflyCount = Math.min(Math.floor(treeLevel / 3), 3)

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {/* Main Growth Tree Visualization */}
      <Card className="md:col-span-2 lg:col-span-2 relative overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-950 border-green-200 dark:border-green-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading">
            <TreePine className="h-5 w-5 text-primary" />
            Your Kalpavriksha Tree - {getTreeGrowthStage()}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            {/* Animated Tree Container */}
            <div className="relative w-full flex justify-center" style={{ height: `${treeHeight}px` }}>
              
              {/* Butterflies floating around */}
              {[...Array(butterflyCount)].map((_, i) => (
                <div 
                  key={`butterfly-${animationKey}-${i}`}
                  className="absolute text-xl animate-bounce z-10"
                  style={{
                    left: `${20 + (i * 30)}%`,
                    top: `${10 + (i * 20)}%`,
                    animationDelay: `${i * 1.5}s`,
                    animationDuration: '4s'
                  }}
                >
                  🦋
                </div>
              ))}

              {/* Floating sparkles */}
              {[...Array(3)].map((_, i) => (
                <div 
                  key={`sparkle-${i}`}
                  className="absolute text-sm animate-pulse"
                  style={{
                    left: `${30 + (i * 25)}%`,
                    top: `${15 + (i * 30)}%`,
                    animationDelay: `${i * 2}s`,
                    animationDuration: '3s',
                    color: '#22C55E'
                  }}
                >
                  ✨
                </div>
              ))}
              
              {/* Tree SVG with gentle swaying animation */}
              <div 
                className="animate-pulse"
                style={{ 
                  animationDuration: '6s',
                  transformOrigin: '50% 100%'
                }}
              >
                <svg 
                  width="250" 
                  height={treeHeight} 
                  viewBox={`0 0 250 ${treeHeight}`}
                  className={`transition-all duration-1000 ${animationKey > 0 ? 'drop-shadow-lg' : ''}`}
                >
                  {/* Tree Trunk */}
                  <rect
                    x="120"
                    y={treeHeight - 80}
                    width="10"
                    height="80"
                    fill="#8B4513"
                    rx="5"
                    className="animate-pulse"
                    style={{ animationDuration: '4s', animationDelay: '0.5s' }}
                  />
                  
                  {/* Main Tree Foliage */}
                  <ellipse
                    cx="125"
                    cy={treeHeight - 120}
                    rx={40 + (treeLevel * 3)}
                    ry={30 + (treeLevel * 2)}
                    fill="#22C55E"
                    opacity="0.8"
                    className="animate-pulse"
                    style={{ animationDuration: '5s', animationDelay: '1s' }}
                  />
                  
                  {/* Secondary foliage layers for mature trees */}
                  {treeLevel > 5 && (
                    <ellipse
                      cx="125"
                      cy={treeHeight - 140}
                      rx={30 + (treeLevel * 2)}
                      ry={25 + (treeLevel * 1.5)}
                      fill="#16A34A"
                      opacity="0.7"
                      className="animate-pulse"
                      style={{ animationDuration: '6s', animationDelay: '1.5s' }}
                    />
                  )}

                  {/* Branches */}
                  {[...Array(branchCount)].map((_, i) => {
                    const angle = (i * 60) - 30
                    const branchLength = 25 + (i * 3)
                    const startY = treeHeight - 100 - (i * 8)
                    const endX = 125 + Math.sin(angle * Math.PI / 180) * branchLength
                    const endY = startY - Math.cos(angle * Math.PI / 180) * branchLength
                    
                    return (
                      <g key={`branch-${animationKey}-${i}`}>
                        <line
                          x1="125"
                          y1={startY}
                          x2={endX}
                          y2={endY}
                          stroke="#8B4513"
                          strokeWidth={Math.max(1, 4 - i)}
                          strokeLinecap="round"
                          className="animate-pulse"
                          style={{ 
                            animationDuration: '7s',
                            animationDelay: `${2 + (i * 0.3)}s`
                          }}
                        />
                        
                        {/* Leaves on branches */}
                        {treeLevel > 2 && (
                          <circle
                            cx={endX}
                            cy={endY}
                            r={3 + Math.random() * 2}
                            fill="#84CC16"
                            opacity="0.8"
                            className="animate-bounce"
                            style={{
                              animationDuration: `${4 + (i * 0.5)}s`,
                              animationDelay: `${3 + (i * 0.4)}s`
                            }}
                          />
                        )}
                      </g>
                    )
                  })}

                  {/* Fruits (Achievements) */}
                  {achievements.slice(0, Math.min(6, fruitCount)).map((achievement, i) => {
                    if (!achievement.earned) return null
                    const fruitAngle = (i * 72) // Distribute evenly around tree
                    const fruitRadius = 35 + (i * 3)
                    const fruitX = 125 + Math.sin(fruitAngle * Math.PI / 180) * fruitRadius
                    const fruitY = treeHeight - 120 + Math.cos(fruitAngle * Math.PI / 180) * fruitRadius
                    
                    return (
                      <circle
                        key={`fruit-${animationKey}-${i}`}
                        cx={fruitX}
                        cy={fruitY}
                        r="4"
                        fill={i % 2 === 0 ? "#EF4444" : "#F59E0B"}
                        className="animate-bounce"
                        style={{
                          animationDuration: '3s',
                          animationDelay: `${4 + (i * 0.5)}s`,
                          filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))'
                        }}
                      />
                    )
                  })}
                  
                  {/* Flowers for high-level trees */}
                  {treeLevel > 7 && [...Array(Math.min(4, treeLevel - 7))].map((_, i) => {
                    const flowerAngle = (i * 90) + 45
                    const flowerRadius = 25
                    const flowerX = 125 + Math.sin(flowerAngle * Math.PI / 180) * flowerRadius
                    const flowerY = treeHeight - 130 + Math.cos(flowerAngle * Math.PI / 180) * flowerRadius
                    
                    return (
                      <circle
                        key={`flower-${animationKey}-${i}`}
                        cx={flowerX}
                        cy={flowerY}
                        r="2"
                        fill="#EC4899"
                        className="animate-pulse"
                        style={{
                          animationDuration: '2s',
                          animationDelay: `${5 + (i * 0.3)}s`
                        }}
                      />
                    )
                  })}
                </svg>
              </div>
            </div>
            
            {/* Tree Stats */}
            <div className="w-full space-y-4">
              <div className="text-center">
                <Badge variant="secondary" className="bg-primary/20 text-primary font-semibold mb-2">
                  Level {treeLevel}
                </Badge>
                <p className="text-lg font-accent font-medium text-primary">
                  {getMotivationalMessage()}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {totalPoints} points • {fruitCount} fruits • {butterflyCount} butterflies
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Attendance</span>
                    <span className="text-sm text-muted-foreground">{attendanceRate}%</span>
                  </div>
                  <Progress value={attendanceRate} className="h-2" />
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-muted-foreground">{curriculumCompletion}%</span>
                  </div>
                  <Progress value={curriculumCompletion} className="h-2" />
                </div>
              </div>

              {/* Tree Features Grid */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="text-center p-3 bg-background/70 rounded-lg border hover:bg-background transition-colors">
                  <div className="text-2xl mb-1">🍎</div>
                  <div className="text-sm font-medium">Knowledge Fruits</div>
                  <div className="text-xs text-muted-foreground">{fruitCount} earned</div>
                </div>
                <div className="text-center p-3 bg-background/70 rounded-lg border hover:bg-background transition-colors">
                  <div className="text-2xl mb-1">🍃</div>
                  <div className="text-sm font-medium">Wisdom Leaves</div>
                  <div className="text-xs text-muted-foreground">{branchCount * 4} leaves</div>
                </div>
                {treeLevel > 7 && (
                  <div className="text-center p-3 bg-background/70 rounded-lg border hover:bg-background transition-colors">
                    <div className="text-2xl mb-1">🌸</div>
                    <div className="text-sm font-medium">Growth Flowers</div>
                    <div className="text-xs text-muted-foreground">{Math.min(4, treeLevel - 7)} bloomed</div>
                  </div>
                )}
                <div className="text-center p-3 bg-background/70 rounded-lg border hover:bg-background transition-colors">
                  <div className="text-2xl mb-1">🦋</div>
                  <div className="text-sm font-medium">Joy Butterflies</div>
                  <div className="text-xs text-muted-foreground">{butterflyCount} visiting</div>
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
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 hover-elevate ${
                  achievement.earned ? 'bg-primary/10' : 'bg-muted/50'
                }`}
                onClick={() => setSelectedAchievement(
                  selectedAchievement === achievement.id ? null : achievement.id
                )}
                data-testid={`achievement-${achievement.id}`}
              >
                <div className={`p-2 rounded-full transition-all ${
                  achievement.earned ? 'bg-primary/20 animate-pulse' : 'bg-muted'
                }`}>
                  {achievement.icon === 'leaf' && <Leaf className="h-4 w-4" />}
                  {achievement.icon === 'star' && <Star className="h-4 w-4" />}
                  {achievement.icon === 'target' && <Target className="h-4 w-4" />}
                  {achievement.icon === 'trend' && <TrendingUp className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{achievement.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{achievement.description}</p>
                  {achievement.progress !== undefined && !achievement.earned && (
                    <Progress value={achievement.progress} className="h-1 mt-1" />
                  )}
                </div>
                {achievement.earned && (
                  <Badge variant="secondary" className="text-xs animate-pulse">
                    ✓ Earned
                  </Badge>
                )}
              </div>
            ))}
            
            <div className="text-center pt-2">
              <p className="text-xs text-muted-foreground">
                {achievements.filter(a => a.earned).length} of {achievements.length} achievements unlocked
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}