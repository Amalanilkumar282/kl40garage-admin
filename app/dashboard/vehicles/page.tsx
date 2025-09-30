'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaStar,
  FaSearch,
  FaFilter,
  FaCar,
} from 'react-icons/fa';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { IVehicle } from '@/models/Vehicle';

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<IVehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });

  useEffect(() => {
    fetchVehicles();
  }, [pagination.page, statusFilter]);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
      });

      if (statusFilter) params.append('status', statusFilter);
      if (searchTerm) params.append('search', searchTerm);

      const response = await fetch(`/api/vehicles?${params}`);
      const data = await response.json();

      if (data.success) {
        setVehicles(data.data);
        setPagination(data.pagination);
      }
    } catch (error) {
      toast.error('Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this vehicle?')) return;

    try {
      const response = await fetch(`/api/vehicles/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        toast.success('Vehicle deleted successfully');
        fetchVehicles();
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error('Failed to delete vehicle');
    }
  };

  const handleSearch = () => {
    setPagination({ ...pagination, page: 1 });
    fetchVehicles();
  };

  const getStatusBadge = (status: string) => {
    const badges: Record<string, string> = {
      available: 'badge-success',
      sold: 'badge-danger',
      reserved: 'badge-warning',
      under_inspection: 'badge-info',
    };
    return badges[status] || 'badge-info';
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8 bg-gradient-primary">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Vehicle Management
              </h1>
              <p className="text-gray-400">
                Manage your premium vehicle inventory
              </p>
            </div>
            <Link href="/dashboard/vehicles/new" className="btn-primary">
              <FaPlus className="inline mr-2" />
              Add New Vehicle
            </Link>
          </div>

          {/* Filters */}
          <div className="card mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="input-label">
                  <FaSearch className="inline mr-2" />
                  Search
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Search by title, brand, model..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <div>
                <label className="input-label">
                  <FaFilter className="inline mr-2" />
                  Status
                </label>
                <select
                  className="input-field"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                  <option value="reserved">Reserved</option>
                  <option value="under_inspection">Under Inspection</option>
                </select>
              </div>
              <div className="flex items-end">
                <button onClick={handleSearch} className="btn-primary w-full">
                  Apply Filters
                </button>
              </div>
            </div>
          </div>

          {/* Vehicles Table */}
          {loading ? (
            <div className="flex items-center justify-center h-96">
              <div className="spinner"></div>
            </div>
          ) : vehicles.length === 0 ? (
            <div className="card text-center py-12">
              <FaCar className="text-6xl text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No vehicles found
              </h3>
              <p className="text-gray-400 mb-4">
                Start by adding your first premium vehicle
              </p>
              <Link href="/dashboard/vehicles/new" className="btn-primary">
                <FaPlus className="inline mr-2" />
                Add Vehicle
              </Link>
            </div>
          ) : (
            <>
              <div className="table-container bg-dark-900">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Vehicle</th>
                      <th>Brand</th>
                      <th>Year</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Views</th>
                      <th>Featured</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicles.map((vehicle) => (
                      <tr key={vehicle._id}>
                        <td>
                          <div className="flex items-center space-x-3">
                            {vehicle.images[0] && (
                              <img
                                src={vehicle.images[0].url}
                                alt={vehicle.title}
                                className="w-16 h-12 object-cover rounded"
                              />
                            )}
                            <div>
                              <p className="font-medium text-white">
                                {vehicle.title}
                              </p>
                              <p className="text-xs text-gray-400">
                                {vehicle.model}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="text-white">{vehicle.brand}</td>
                        <td className="text-white">{vehicle.year}</td>
                        <td className="text-primary-yellow font-semibold">
                          ${vehicle.price.toLocaleString()}
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadge(vehicle.status)}`}>
                            {vehicle.status}
                          </span>
                        </td>
                        <td className="text-white">
                          <FaEye className="inline mr-1 text-gray-400" />
                          {vehicle.views}
                        </td>
                        <td>
                          {vehicle.isFeatured && (
                            <FaStar className="text-primary-yellow" />
                          )}
                        </td>
                        <td>
                          <div className="flex space-x-2">
                            <Link
                              href={`/dashboard/vehicles/${vehicle._id}/edit`}
                              className="p-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30 transition-colors"
                              title="Edit"
                            >
                              <FaEdit />
                            </Link>
                            <button
                              onClick={() => handleDelete(vehicle._id!)}
                              className="p-2 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                              title="Delete"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-6">
                <p className="text-gray-400">
                  Showing {vehicles.length} of {pagination.total} vehicles
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() =>
                      setPagination({ ...pagination, page: pagination.page - 1 })
                    }
                    disabled={pagination.page === 1}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Previous
                  </button>
                  <span className="px-4 py-2 bg-dark-800 rounded-lg text-white">
                    Page {pagination.page} of {pagination.pages}
                  </span>
                  <button
                    onClick={() =>
                      setPagination({ ...pagination, page: pagination.page + 1 })
                    }
                    disabled={pagination.page >= pagination.pages}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
