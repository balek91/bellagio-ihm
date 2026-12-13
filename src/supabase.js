import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY
const callbackParams = new URLSearchParams(window.location.hash.slice(1))
const callbackError = callbackParams.get('error_description')

let supabase = null
if (url && key) {
  try {
    supabase = createClient(url, key)
  } catch (error) {
    console.error('Configuration Supabase invalide :', error)
  }
}

export { callbackError, supabase }
