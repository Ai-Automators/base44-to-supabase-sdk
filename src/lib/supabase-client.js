import { createClient } from '@supabase/supabase-js'

// Handle both Vite (import.meta.env) and Node.js (process.env) environments
const getEnvVar = (key, defaultValue) => {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env[key] || defaultValue
  }
  return process.env[key] || defaultValue
}

const supabaseUrl = getEnvVar('VITE_SUPABASE_URL', 'https://tjgmhirbdyacbeodippv.supabase.co')
const supabaseAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRqZ21oaXJiZHlhY2Jlb2RpcHB2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0ODgyNDcsImV4cCI6MjA5MTA2NDI0N30.uZltD2c9ThpPHNk6noiZi_JJBlou6mr9_wD16o6cOqU')

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
