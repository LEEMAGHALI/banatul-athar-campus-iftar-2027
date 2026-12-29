import { useEffect, useState } from 'react'
import { getCampaignStats } from '../lib/supabase'
import { formatGHS } from '../lib/config'
export default function ProgressCard(){
 const [stats,setStats]=useState({amount_raised:0,target_amount:50000,beneficiary_schools:5})
 useEffect(()=>{getCampaignStats().then(setStats)},[])
 const percent=Math.min(100,Math.round((Number(stats.amount_raised||0)/Number(stats.target_amount||50000))*100))
 return <div className="progress-card"><div className="progress-top"><div><span className="muted-label">Amount raised</span><strong>{formatGHS(stats.amount_raised)}</strong></div><div className="goal-number"><span className="muted-label">Campaign target</span><strong>{formatGHS(stats.target_amount)}</strong></div></div><div className="progress-track"><span style={{width:`${percent}%`}}/></div><div className="progress-bottom"><span>{percent}% of our goal</span><span>Goal: up to {stats.beneficiary_schools} schools</span></div><p className="tiny-note">Fundraising figures are updated using confirmed donation records.</p></div>
}
