import RoleSelector from '../RoleSelector'

export default function RoleSelectorExample() {
  const handleRoleSelect = (role: 'student' | 'teacher' | 'parent' | 'principal') => {
    console.log('Selected role:', role)
    // In a real app, this would navigate to the role-specific dashboard
  }

  return (
    <RoleSelector onRoleSelect={handleRoleSelect} />
  )
}