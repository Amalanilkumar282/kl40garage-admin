'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import {
  FaCar,
  FaChartLine,
  FaCheckCircle,
  FaDollarSign,
  FaEye,
  FaEnvelope,
  FaStar,
  FaTimes,
} from 'react-icons/fa';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

interface DashboardStats {
  totalVehicles: number;
  availableVehicles: number;
  soldVehicles: number;
  featuredVehicles: number;
  totalValue: number;
  totalViews: number;
  totalInquiries: number;
  brandDistribution: { _id: string; count: number }[];
  recentVehicles: any[];
}

export default function DashboardPage() {
  const { data: session } = useSession();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats');
      const data = await response.json();
      if (data.success) {
        setStats(data.data);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1">
          <Header />
          <main className="p-8">
            <div className="flex items-center justify-center h-96">
              <div className="spinner"></div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Vehicles',
      value: stats?.totalVehicles || 0,
      icon: FaCar,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30',
    },
    {
      title: 'Available',
      value: stats?.availableVehicles || 0,
      icon: FaCheckCircle,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
    },
    {
      title: 'Sold',
      value: stats?.soldVehicles || 0,
      icon: FaTimes,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/30',
    },
    {
      title: 'Featured',
      value: stats?.featuredVehicles || 0,
      icon: FaStar,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30',
    },
    {
      title: 'Total Value',
      value: `$${(stats?.totalValue || 0).toLocaleString()}`,
      icon: FaDollarSign,
      color: 'from-green-500 to-emerald-600',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30',
    },
    {
      title: 'Total Views',
      value: stats?.totalViews || 0,
      icon: FaEye,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30',
    },
    {
      title: 'Inquiries',
      value: stats?.totalInquiries || 0,
      icon: FaEnvelope,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30',
    },
    {
      title: 'Performance',
      value: '95%',
      icon: FaChartLine,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-500/30',
    },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8 bg-gradient-primary">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">
              Welcome back, {session?.user?.name}! 👋
            </h1>
            <p className="text-gray-400">
              Here's what's happening with your premium vehicles today.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {statCards.map((stat, index) => (
              <div
                key={index}
                className={`card ${stat.bgColor} border ${stat.borderColor} hover:scale-105 transition-transform duration-200`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm font-medium mb-1">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-white">
                      {stat.value}
                    </p>
                  </div>
                  <div
                    className={`p-4 rounded-lg bg-gradient-to-br ${stat.color}`}
                  >
                    <stat.icon className="text-2xl text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Brand Distribution */}
            <div className="card">
              <h2 className="text-xl font-bold text-primary-yellow mb-4">
                Top Brands
              </h2>
              <div className="space-y-4">
                {stats?.brandDistribution.slice(0, 5).map((brand, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-gradient-accent flex items-center justify-center text-black font-bold mr-3">
                        {index + 1}
                      </div>
                      <span className="text-white font-medium">{brand._id}</span>
                    </div>
                    <span className="text-primary-yellow font-bold">
                      {brand.count} vehicles
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Vehicles */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-primary-yellow">
                  Recent Vehicles
                </h2>
                <Link
                  href="/dashboard/vehicles"
                  className="text-sm text-primary-orange hover:text-primary-yellow transition-colors"
                >
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {stats?.recentVehicles.slice(0, 5).map((vehicle, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-dark-700 rounded-lg hover:bg-dark-600 transition-colors"
                  >
                    <div>
                      <p className="text-white font-medium text-sm">
                        {vehicle.title}
                      </p>
                      <p className="text-gray-400 text-xs mt-1">
                        {vehicle.brand} • ${vehicle.price.toLocaleString()}
                      </p>
                    </div>
                    <span
                      className={`badge ${
                        vehicle.status === 'available'
                          ? 'badge-success'
                          : vehicle.status === 'sold'
                          ? 'badge-danger'
                          : 'badge-warning'
                      }`}
                    >
                      {vehicle.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 card">
            <h2 className="text-xl font-bold text-primary-yellow mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Link
                href="/dashboard/vehicles/new"
                className="p-6 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all hover:scale-105 text-center group"
              >
                <FaCar className="text-4xl text-primary-yellow mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold mb-2">Add New Vehicle</h3>
                <p className="text-gray-400 text-sm">
                  List a new premium vehicle
                </p>
              </Link>
              <Link
                href="/dashboard/vehicles"
                className="p-6 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all hover:scale-105 text-center group"
              >
                <FaChartLine className="text-4xl text-primary-orange mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold mb-2">View All Vehicles</h3>
                <p className="text-gray-400 text-sm">
                  Manage your inventory
                </p>
              </Link>
              <Link
                href="/dashboard/settings"
                className="p-6 bg-dark-700 rounded-lg hover:bg-dark-600 transition-all hover:scale-105 text-center group"
              >
                <FaEnvelope className="text-4xl text-primary-red mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="text-white font-semibold mb-2">Check Inquiries</h3>
                <p className="text-gray-400 text-sm">
                  View customer messages
                </p>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
