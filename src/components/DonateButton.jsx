
import { Heart, ExternalLink } from 'lucide-react'

const DONATION_URL = 'https://paystack.shop/pay/e5au-q7j24'

export default function DonateButton({
  children = 'Donate Now',
  className = ''
}) {
  return (
    <a
      className={`button ${className}`}
      href={DONATION_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Heart size={17} />
      {children}
      <ExternalLink size={14} />
    </a>
  )
}
