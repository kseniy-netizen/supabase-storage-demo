import { supabase } from '../lib/supabase.js'
// по умолчанию работаем с бакетом product-images
export function publicImageUrl(imageKey, bucket = 'images') {
 const { data } = supabase.storage.from(bucket).getPublicUrl(imageKey)
 return data.publicUrl
}