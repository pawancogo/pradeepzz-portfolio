/**
 * Unauthorized Access Component
 * Displayed when authentication fails
 * Similar to SubscriptionWarning but for authentication
 */

'use client'

import { usePathname } from 'next/navigation'

interface UnauthorizedAccessProps {
  pathname?: string
}

export const UnauthorizedAccess = ({ pathname }: UnauthorizedAccessProps) => {
  const currentPathname = usePathname() || pathname

  return (
    <div className="w-full py-12 sm:py-16 lg:py-20 relative z-10 overflow-x-hidden">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-2xl shadow-2xl p-8 sm:p-10 border border-white/20 text-center">
          <div className="text-6xl mb-6">🔒</div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
            Unauthorized Access
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-red-400 to-orange-400 mx-auto rounded-full mb-6"></div>
          <p className="text-white/80 text-lg sm:text-xl mb-6">
            Access to this application has been restricted.
          </p>
          <p className="text-white/70 text-base mb-8">
            Your authentication credentials do not match the required authorization. 
            Please verify your credentials match the data in the sheet.
          </p>
          <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl p-6 border border-red-400/30 backdrop-blur-sm mb-6">
            <p className="text-white/90 text-sm mb-2 font-medium">Required Environment Variables:</p>
            <ul className="text-white/80 text-sm text-left space-y-1">
              <li>• <code className="bg-white/10 px-2 py-1 rounded">AUTH_NAME</code> or <code className="bg-white/10 px-2 py-1 rounded">NAME</code></li>
              <li>• <code className="bg-white/10 px-2 py-1 rounded">AUTH_EMAIL</code> or <code className="bg-white/10 px-2 py-1 rounded">EMAIL</code></li>
              <li>• <code className="bg-white/10 px-2 py-1 rounded">AUTH_MOBILE</code> or <code className="bg-white/10 px-2 py-1 rounded">MOBILE</code></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

