'use client';

import { useSession, signOut } from 'next-auth/react';
import { FaBell, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useState } from 'react';

export default function Header() {
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSignOut = () => {
    signOut({ callbackUrl: '/login' });
  };

  return (
    <header className="h-16 bg-dark-900 border-b border-dark-700 flex items-center justify-between px-8">
      {/* Left side - could add breadcrumbs or search */}
      <div className="flex items-center space-x-4">
        <h2 className="text-xl font-semibold text-white">
          Premium Vehicle Management
        </h2>
      </div>

      {/* Right side - User menu */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button className="p-2 rounded-lg hover:bg-dark-800 transition-colors relative">
          <FaBell className="text-xl text-gray-400 hover:text-white" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary-red rounded-full"></span>
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center space-x-3 p-2 rounded-lg hover:bg-dark-800 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center">
              <FaUser className="text-black" />
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-white">
                {session?.user?.name}
              </p>
              <p className="text-xs text-gray-400">
                {(session?.user as any)?.role || 'Admin'}
              </p>
            </div>
          </button>

          {/* Dropdown */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-dark-800 rounded-lg shadow-xl border border-dark-700 py-2 z-50">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-gray-400 hover:bg-dark-700 hover:text-white transition-colors"
              >
                <FaSignOutAlt />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
