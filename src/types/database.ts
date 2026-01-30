export type UserRole = 'doctor' | 'patient'

export type SeverityLevel = 0 | 1 | 2 | 3

export const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  0: '无',
  1: '轻微',
  2: '中等',
  3: '严重',
}

export interface Profile {
  id: string
  user_id: string
  role: UserRole
  name: string
  avatar_url?: string
  created_at: string
}

export interface DoctorPatient {
  id: string
  doctor_id: string
  patient_id: string
  invite_code: string
  status: 'pending' | 'active' | 'inactive'
  created_at: string
}

export interface SymptomType {
  id: string
  doctor_id: string | null
  name: string
  icon: string
  is_default: boolean
  created_at: string
}

export interface SymptomLog {
  id: string
  patient_id: string
  symptom_type_id: string
  severity: SeverityLevel
  logged_at: string
  created_at: string
}

export interface Intervention {
  id: string
  patient_id: string
  doctor_id: string
  name: string
  dosage: string
  frequency: string
  start_date: string
  end_date?: string
  is_active: boolean
  created_at: string
}

export interface MedicationLog {
  id: string
  intervention_id: string
  taken_at: string
  skipped: boolean
  note?: string
  created_at: string
}

// Extended types with relations
export interface SymptomLogWithType extends SymptomLog {
  symptom_type: SymptomType
}

export interface PatientWithProfile extends DoctorPatient {
  patient: Profile
}
