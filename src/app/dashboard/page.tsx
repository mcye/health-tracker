import { redirect } from 'next/navigation'

export default function Dashboard() {
  // TODO: Check user role and redirect accordingly
  // For demo, redirect to patient dashboard
  redirect('/patient/dashboard')
}
