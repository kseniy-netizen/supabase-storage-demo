import { createClient } from '@supabase/supabase-js'
// URL и ключ берём из Supabase Dashboard → Project Settings → API
const supabaseUrl = 'https://zkzkfztfnjgtbrkddzdv.supabase.co'
const supabaseKey ='sb_publishable_VQ4a3h1niPs8WEFWm2H9Bw_2Y6iZFIY'
export const supabase = createClient(supabaseUrl, supabaseKey)
