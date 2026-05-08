import { createClient } from '@supabase/supabase-js';
import 'dotenv/config'

const SUPABASE_URL = "https://jnfclngkneerokjeuhyp.supabase.co"
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpuZmNsbmdrbmVlcm9ramV1aHlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU3NjYzNzgsImV4cCI6MjA5MTM0MjM3OH0.hqkN9wC8DtJ4lINv_YW_9YNq8eQE7-QumINnUMaV8I0"
const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
)

export default supabase