import Header from '../Header'

export default function HeaderExample() {
  return (
    <Header 
      userRole="student"
      userName="Alex Johnson"
      notificationCount={5}
    />
  )
}