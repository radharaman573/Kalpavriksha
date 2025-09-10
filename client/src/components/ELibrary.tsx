import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { 
  BookOpen, Search, Filter, Star, Download, Eye, 
  Clock, User, Calendar, Tag, Heart, Share2
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Book {
  id: string
  title: string
  author: string
  subject: string
  grade: string
  type: 'textbook' | 'reference' | 'fiction' | 'research' | 'magazine'
  rating: number
  downloads: number
  pages: number
  publishedDate: string
  description: string
  thumbnail: string
  isFavorite: boolean
  tags: string[]
}

interface ELibraryProps {
  userRole: 'student' | 'teacher' | 'parent' | 'principal'
}

export default function ELibrary({ userRole }: ELibraryProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedGrade, setSelectedGrade] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [selectedTab, setSelectedTab] = useState('browse')

  // Mock library data
  const books: Book[] = [
    {
      id: '1',
      title: 'Advanced Mathematics - Class XII',
      author: 'Dr. R.S. Aggarwal',
      subject: 'Mathematics',
      grade: '12',
      type: 'textbook',
      rating: 4.8,
      downloads: 2435,
      pages: 456,
      publishedDate: '2023-04-15',
      description: 'Comprehensive mathematics textbook covering calculus, algebra, and trigonometry for senior secondary students.',
      thumbnail: '📚',
      isFavorite: true,
      tags: ['calculus', 'algebra', 'trigonometry', 'ncert']
    },
    {
      id: '2', 
      title: 'Physics Fundamentals',
      author: 'Prof. H.C. Verma',
      subject: 'Science',
      grade: '11',
      type: 'textbook',
      rating: 4.9,
      downloads: 3120,
      pages: 523,
      publishedDate: '2023-03-20',
      description: 'Essential physics concepts with practical examples and problem-solving techniques.',
      thumbnail: '⚛️',
      isFavorite: false,
      tags: ['mechanics', 'optics', 'thermodynamics', 'waves']
    },
    {
      id: '3',
      title: 'English Literature Anthology',
      author: 'Multiple Authors',
      subject: 'English',
      grade: '10',
      type: 'textbook',
      rating: 4.6,
      downloads: 1876,
      pages: 321,
      publishedDate: '2023-02-10',
      description: 'Collection of classic and modern literature pieces for comprehensive English study.',
      thumbnail: '📖',
      isFavorite: true,
      tags: ['poetry', 'prose', 'drama', 'literature']
    },
    {
      id: '4',
      title: 'World History - Medieval Period',
      author: 'Dr. Bipan Chandra',
      subject: 'History', 
      grade: '9',
      type: 'reference',
      rating: 4.5,
      downloads: 1234,
      pages: 412,
      publishedDate: '2023-01-25',
      description: 'Detailed study of medieval world history including major civilizations and events.',
      thumbnail: '🏛️',
      isFavorite: false,
      tags: ['medieval', 'civilizations', 'empires', 'culture']
    },
    {
      id: '5',
      title: 'Scientific American - Latest Edition',
      author: 'Scientific American',
      subject: 'Science',
      grade: 'all',
      type: 'magazine',
      rating: 4.7,
      downloads: 892,
      pages: 78,
      publishedDate: '2024-01-01',
      description: 'Monthly science magazine featuring latest research and discoveries.',
      thumbnail: '🔬',
      isFavorite: true,
      tags: ['research', 'discoveries', 'innovation', 'technology']
    },
    {
      id: '6',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      subject: 'English',
      grade: 'all',
      type: 'fiction',
      rating: 4.4,
      downloads: 2101,
      pages: 180,
      publishedDate: '1925-04-10',
      description: 'Classic American novel exploring themes of wealth, love, and the American Dream.',
      thumbnail: '📘',
      isFavorite: false,
      tags: ['classic', 'american-literature', 'novel', '1920s']
    }
  ]

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || book.type === selectedCategory
    const matchesGrade = selectedGrade === 'all' || book.grade === selectedGrade
    return matchesSearch && matchesCategory && matchesGrade
  })

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case 'popular': return b.downloads - a.downloads
      case 'rating': return b.rating - a.rating
      case 'recent': return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
      case 'title': return a.title.localeCompare(b.title)
      default: return 0
    }
  })

  const favoriteBooks = books.filter(book => book.isFavorite)
  const recentBooks = books.slice().sort((a, b) => 
    new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  ).slice(0, 3)

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'textbook': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
      case 'reference': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'fiction': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
      case 'research': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400'
      case 'magazine': return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const toggleFavorite = (bookId: string) => {
    console.log(`Toggling favorite for book ${bookId}`)
    // In real app, this would update the database
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-heading font-semibold text-primary mb-2">
            Digital Library
          </h2>
          <p className="text-muted-foreground">
            Access thousands of books, textbooks, and educational resources
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary">{books.length}</div>
          <div className="text-sm text-muted-foreground">Total Books</div>
        </div>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="browse">Browse Books</TabsTrigger>
          <TabsTrigger value="favorites">My Favorites</TabsTrigger>
          <TabsTrigger value="recent">Recently Added</TabsTrigger>
        </TabsList>

        <TabsContent value="browse" className="space-y-6">
          {/* Search and Filter Controls */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by title, author, or subject..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search-books"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="textbook">Textbooks</SelectItem>
                  <SelectItem value="reference">Reference</SelectItem>
                  <SelectItem value="fiction">Fiction</SelectItem>
                  <SelectItem value="research">Research</SelectItem>
                  <SelectItem value="magazine">Magazines</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Grade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Grades</SelectItem>
                  <SelectItem value="9">Grade 9</SelectItem>
                  <SelectItem value="10">Grade 10</SelectItem>
                  <SelectItem value="11">Grade 11</SelectItem>
                  <SelectItem value="12">Grade 12</SelectItem>
                </SelectContent>
              </Select>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="recent">Recently Added</SelectItem>
                  <SelectItem value="title">Title A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Book Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {sortedBooks.map((book) => (
              <Card key={book.id} className="hover-elevate transition-all duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{book.thumbnail}</div>
                      <div className="flex-1">
                        <Badge variant="outline" className={getTypeColor(book.type)}>
                          {book.type}
                        </Badge>
                        <CardTitle className="text-base font-heading mt-1 line-clamp-2">
                          {book.title}
                        </CardTitle>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(book.id)}
                      className="p-1 h-8 w-8"
                    >
                      <Heart className={`h-4 w-4 ${
                        book.isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
                      }`} />
                    </Button>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-3 w-3" />
                      <span>{book.author}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span>{book.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        <span>{book.downloads.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        <span>{book.pages}p</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {book.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {book.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        <Tag className="h-2 w-2 mr-1" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm" data-testid={`button-read-${book.id}`}>
                      <Eye className="h-3 w-3 mr-1" />
                      Read
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-download-${book.id}`}>
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    <Button variant="outline" size="sm" data-testid={`button-share-${book.id}`}>
                      <Share2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {sortedBooks.length === 0 && (
            <Card className="p-8 text-center">
              <div className="flex flex-col items-center gap-4">
                <BookOpen className="h-12 w-12 text-muted-foreground" />
                <div>
                  <h3 className="font-heading font-semibold mb-2">No books found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your search terms or filters
                  </p>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="favorites">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {favoriteBooks.map((book) => (
              <Card key={book.id} className="hover-elevate transition-all duration-200">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{book.thumbnail}</div>
                    <div>
                      <CardTitle className="text-base font-heading">{book.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                    </div>
                    <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>{book.rating}</span>
                    </div>
                    <Badge variant="outline" className={getTypeColor(book.type)}>
                      {book.type}
                    </Badge>
                  </div>
                  <Button className="w-full" size="sm">
                    <Eye className="h-3 w-3 mr-1" />
                    Continue Reading
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="recent">
          <div className="space-y-4">
            {recentBooks.map((book) => (
              <Card key={book.id} className="hover-elevate">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{book.thumbnail}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className={getTypeColor(book.type)}>
                          {book.type}
                        </Badge>
                        <Badge variant="secondary" className="text-xs">
                          New
                        </Badge>
                      </div>
                      <h3 className="font-heading font-semibold">{book.title}</h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>Added {new Date(book.publishedDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          <span>{book.downloads} downloads</span>
                        </div>
                      </div>
                    </div>
                    <Button size="sm">
                      <Eye className="h-3 w-3 mr-1" />
                      Read Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}