import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { subscriptionService } from '../services/subscriptionService'
import { SubscriptionStatus } from '../domain/models'

export function useSubscriptionRedirect() {
  const router = useRouter()
  const pathname = usePathname()
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>({
    isExpired: false,
    daysRemaining: null,
    isExpiringSoon: false,
    expiryDate: null,
  })

  useEffect(() => {
    const fetchSubscriptionStatus = async () => {
      const apiStatus = await subscriptionService.getStatusFromAPI()
      if (apiStatus) {
        setSubscriptionStatus(apiStatus)
      } else {
        // Fallback to env var if API fails
        setSubscriptionStatus(subscriptionService.getStatus())
      }
    }
    fetchSubscriptionStatus()
  }, [])

  useEffect(() => {
    if (subscriptionStatus.isExpired && !pathname?.includes('/website-inquiry')) {
      router.replace('/website-inquiry')
    }
  }, [subscriptionStatus.isExpired, pathname, router])
}
