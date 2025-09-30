'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  FaHome,
  FaCar,
  FaPlus,
  FaCog,
  FaChartBar,
  FaEnvelope,
} from 'react-icons/fa';

const menuItems = [
  {
    name: 'Dashboard',
    path: '/dashboard',
    icon: FaHome,
  },
  {
    name: 'Vehicles',
    path: '/dashboard/vehicles',
    icon: FaCar,
  },
  {
    name: 'Add Vehicle',
    path: '/dashboard/vehicles/new',
    icon: FaPlus,
  },
  {
    name: 'Analytics',
    path: '/dashboard/analytics',
    icon: FaChartBar,
  },
  {
    name: 'Inquiries',
    path: '/dashboard/inquiries',
    icon: FaEnvelope,
  },
  {
    name: 'Settings',
    path: '/dashboard/settings',
    icon: FaCog,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-dark-900 border-r border-dark-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dark-700">
        <Link href="/dashboard" className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-accent rounded-lg">
            <FaCar className="text-2xl text-black" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">KL40 Garage</h1>
            <p className="text-xs text-primary-yellow">Malik Cars Admin</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-accent text-black font-semibold'
                  : 'text-gray-400 hover:bg-dark-800 hover:text-white'
              }`}
            >
              <item.icon className="text-lg" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-dark-700">
        <div className="card bg-dark-800/50 p-4">
          <p className="text-xs text-gray-400 mb-2">Need Help?</p>
          <p className="text-sm text-white mb-3">
            Check our documentation for guidance
          </p>
          <button className="w-full btn-secondary text-xs py-2">
            View Docs
          </button>
        </div>
      </div>
    </aside>
  );
}
