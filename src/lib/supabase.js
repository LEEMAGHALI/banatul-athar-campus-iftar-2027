import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = url && key && !url.includes('YOUR_PROJECT') && !key.includes('YOUR_SUPABASE')
  ? createClient(url, key)
  : null

export async function getCampaignStats() {
  if (!supabase) return { amount_raised: 0, target_amount: 50000, beneficiary_schools: 5 }
  const { data, error } = await supabase.from('campaign_stats').select('amount_raised,target_amount,beneficiary_schools').eq('id', 1).maybeSingle()
  if (error || !data) return { amount_raised: 0, target_amount: 50000, beneficiary_schools: 5 }
  return data
}
