import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const SUPABASE_URL = 'https://gxtdpobtngjmmrmedduz.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd4dGRwb2J0bmdqbW1ybWVkZHV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE2MzYzNTgsImV4cCI6MjA5NzIxMjM1OH0.PpsIeKu1ZapHapu8EQUGyPza7kIEPgeZQdcUU_PQZtU'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
