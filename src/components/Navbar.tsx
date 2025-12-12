'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useMemo, useEffect, useCallback, memo } from 'react'
import Logo from './Logo'
import { Contact, NavigationMeta } from '@/src/types'
import { getBasePath } from '@/src/services/routingService'
import { navigationService } from '@/src/services/navigationService'
import { emailService } from '@/src/services/emailService'
import { subscriptionService } from '@/src/services/subscriptionService'
import { SubscriptionStatus } from '@/src/domain/models'
import { SubscriptionCountdown } from './ui/SubscriptionCountdown'

interface NavbarProps {
  personalInfo?: {
    Name?: string;
    Title?: string;
    Profile_pic?: string;
    ProfilePic?: string;
    profile_pic?: string;
    [key: string]: any;
  };
  contacts?: Contact[];
  metaData?: NavigationMeta[];
}

const Navbar = ({ personalInfo, contacts, metaData }: NavbarProps) => {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [subscriptionStatus, setSubscriptionStatus] = useState<SubscriptionStatus>({
    isExpired: false,
    daysRemaining: null,
    isExpiringSoon: false,
    expiryDate: null,
  })
  
  const basePath = getBasePath();
  
  // OPTIMIZED: Memoize profile-related values to prevent unnecessary re-renders
  // These values don't change when navigating between pages
  const logoProps = useMemo(() => {
    const name = 'Portfolio';
    const profilePic = emailService.extractProfilePic(personalInfo);
    const contact = contacts?.[0];
    const github = contact?.github || contact?.Github || '';
    const linkedin = contact?.linkedin || contact?.Linkedin || '';
    const displayEmail = emailService.getDisplayEmail(personalInfo, contacts);
    
    return {
      name,
      profilePic,
      github,
      linkedin,
      email: displayEmail,
      redirectTo: basePath || '/',
    };
  }, [personalInfo, contacts, basePath]);
  
  // Get subscription status from API (based on auth token expiry) - client-side only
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

  // Generate navigation items from navigation data
  // If navigation data is empty, keep menu empty (no items)
  const allNavItems = useMemo(() => {
    if (!metaData || metaData.length === 0) {
      return []; // Return empty array instead of Home - menu stays empty
    }
    
    const activeSheets = navigationService.getActiveSections(metaData);
    return navigationService.buildNavItems(activeSheets, basePath);
  }, [metaData, basePath]);

  // Desktop nav items - limited to first 7
  const navItems = useMemo(() => {
    return navigationService.limitNavItems(allNavItems, 7);
  }, [allNavItems]);

  const toggleMenu = useCallback(() => setIsMenuOpen(prev => !prev), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  // OPTIMIZED: Memoize isActive function to prevent recreation on every render
  const isActive = useCallback((path: string) => {
    return pathname === path || (path === basePath && pathname === basePath)
  }, [pathname, basePath]);

  return (
    <nav className="glass theme-header fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 min-h-[80px]">
          <div className="min-w-0 flex-1 overflow-hidden pr-2">
            <Logo 
              name={logoProps.name}
              profilePic={logoProps.profilePic}
              onClick={closeMenu} 
              github={logoProps.github} 
              linkedin={logoProps.linkedin} 
              email={logoProps.email}
              redirectTo={logoProps.redirectTo}
            />
          </div>
          
          {/* Desktop Menu - show above 1100px */}
          <div className="hidden min-[1100px]:flex items-center space-x-2 flex-shrink-0">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                prefetch={false}
                className={`theme-menu-item text-sm font-medium ${
                  isActive(item.path) ? 'active' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            <SubscriptionCountdown status={subscriptionStatus} size="desktop" />
          </div>

          {/* Mobile Menu Button and Countdown - show below 1100px */}
          <div className="min-[1100px]:hidden flex items-center gap-2 flex-shrink-0">
            <SubscriptionCountdown status={subscriptionStatus} size="mobile" />
            
            <button 
              onClick={toggleMenu}
              className="text-white p-2.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors border border-white/20 shadow-lg flex-shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="min-[1100px]:hidden border-t border-white/20">
            <div className="px-2 pt-2 pb-4 space-y-1">
              {allNavItems.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  prefetch={false}
                  onClick={closeMenu}
                  className={`theme-menu-item block text-base font-medium ${
                    isActive(item.path) ? 'active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// OPTIMIZED: Memoize Navbar to prevent unnecessary re-renders
// Navbar only needs to re-render when personalInfo, contacts, or metaData change
export default memo(Navbar, (prevProps, nextProps) => {
  // Custom comparison - only re-render if relevant props changed
  return (
    JSON.stringify(prevProps.personalInfo) === JSON.stringify(nextProps.personalInfo) &&
    JSON.stringify(prevProps.contacts) === JSON.stringify(nextProps.contacts) &&
    JSON.stringify(prevProps.metaData) === JSON.stringify(nextProps.metaData)
  )
});
