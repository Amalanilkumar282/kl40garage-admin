'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { FaSave, FaTimes, FaUpload } from 'react-icons/fa';
import { IVehicle } from '@/models/Vehicle';

export default function NewVehiclePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<any>({
    defaultValues: {
      status: 'available',
      isFeatured: false,
      condition: 'Good',
      transmission: 'Automatic',
      fuelType: 'Petrol',
      bodyType: 'Sedan',
      doors: 4,
      seatingCapacity: 5,
      ownershipHistory: 1,
      warrantyAvailable: false,
      serviceHistory: false,
      accidentHistory: false,
      views: 0,
      inquiries: 0,
    },
  });

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);

      // Convert features from comma-separated string to array
      if (typeof data.features === 'string') {
        data.features = data.features.split(',').map((f: string) => f.trim());
      }

      // Prepare images data (using URLs for now)
      const imageUrlsInput = (data as any).imageUrls;
      const imageUrls = imageUrlsInput?.split(',').map((url: string, index: number) => ({
        url: url.trim(),
        alt: `${data.title} - Image ${index + 1}`,
        isPrimary: index === 0,
        order: index,
      })).filter((img: any) => img.url) || [];

      // Validate minimum images
      if (imageUrls.length < 3) {
        toast.error('Please provide at least 3 images for the vehicle');
        setLoading(false);
        return;
      }

      if (imageUrls.length > 15) {
        toast.error('Maximum 15 images allowed');
        setLoading(false);
        return;
      }

      const vehicleData = {
        ...data,
        images: imageUrls,
        price: parseFloat(data.price),
        originalPrice: data.originalPrice ? parseFloat(data.originalPrice) : undefined,
        mileage: parseFloat(data.mileage),
        year: parseInt(data.year),
        seatingCapacity: parseInt(data.seatingCapacity),
        ownershipHistory: parseInt(data.ownershipHistory),
      };

      const response = await fetch('/api/vehicles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(vehicleData),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Vehicle added successfully!');
        router.push('/dashboard/vehicles');
      } else {
        toast.error(result.error || 'Failed to add vehicle');
      }
    } catch (error) {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-8 bg-gradient-primary">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white mb-2">
                  Add New Vehicle
                </h1>
                <p className="text-gray-400">
                  Fill in the details to list a new premium vehicle
                </p>
              </div>
              <button
                onClick={() => router.back()}
                className="btn-secondary"
              >
                <FaTimes className="inline mr-2" />
                Cancel
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Basic Information */}
              <div className="card">
                <h2 className="text-xl font-bold text-primary-yellow mb-4">
                  Basic Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Vehicle Title *</label>
                    <input
                      {...register('title', { required: 'Title is required' })}
                      type="text"
                      className="input-field"
                      placeholder="e.g., 2020 BMW 5 Series M Sport"
                    />
                    {errors.title && (
                      <p className="input-error">{String(errors.title.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Brand *</label>
                    <input
                      {...register('brand', { required: 'Brand is required' })}
                      type="text"
                      className="input-field"
                      placeholder="e.g., BMW"
                    />
                    {errors.brand && (
                      <p className="input-error">{String(errors.brand.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Model *</label>
                    <input
                      {...register('model', { required: 'Model is required' })}
                      type="text"
                      className="input-field"
                      placeholder="e.g., 5 Series"
                    />
                    {errors.model && (
                      <p className="input-error">{String(errors.model.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Year *</label>
                    <input
                      {...register('year', { required: 'Year is required', min: 1990, max: 2025 })}
                      type="number"
                      className="input-field"
                      placeholder="2020"
                    />
                    {errors.year && (
                      <p className="input-error">{String(errors.year.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Price ($) *</label>
                    <input
                      {...register('price', { required: 'Price is required' })}
                      type="number"
                      step="0.01"
                      className="input-field"
                      placeholder="50000"
                    />
                    {errors.price && (
                      <p className="input-error">{String(errors.price.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Original Price ($)</label>
                    <input
                      {...register('originalPrice')}
                      type="number"
                      step="0.01"
                      className="input-field"
                      placeholder="55000"
                    />
                  </div>

                  <div>
                    <label className="input-label">Mileage (km) *</label>
                    <input
                      {...register('mileage', { required: 'Mileage is required' })}
                      type="number"
                      className="input-field"
                      placeholder="50000"
                    />
                    {errors.mileage && (
                      <p className="input-error">{String(errors.mileage.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Condition *</label>
                    <select {...register('condition')} className="input-field">
                      <option value="Excellent">Excellent</option>
                      <option value="Very Good">Very Good</option>
                      <option value="Good">Good</option>
                      <option value="Fair">Fair</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="card">
                <h2 className="text-xl font-bold text-primary-yellow mb-4">
                  Technical Specifications
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Fuel Type *</label>
                    <select {...register('fuelType')} className="input-field">
                      <option value="Petrol">Petrol</option>
                      <option value="Diesel">Diesel</option>
                      <option value="Electric">Electric</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="CNG">CNG</option>
                      <option value="LPG">LPG</option>
                    </select>
                  </div>

                  <div>
                    <label className="input-label">Transmission *</label>
                    <select {...register('transmission')} className="input-field">
                      <option value="Automatic">Automatic</option>
                      <option value="Manual">Manual</option>
                      <option value="Semi-Automatic">Semi-Automatic</option>
                      <option value="CVT">CVT</option>
                    </select>
                  </div>

                  <div>
                    <label className="input-label">Engine Capacity *</label>
                    <input
                      {...register('engineCapacity', { required: 'Engine capacity is required' })}
                      type="text"
                      className="input-field"
                      placeholder="2.0L"
                    />
                    {errors.engineCapacity && (
                      <p className="input-error">{String(errors.engineCapacity.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Body Type *</label>
                    <select {...register('bodyType')} className="input-field">
                      <option value="Sedan">Sedan</option>
                      <option value="SUV">SUV</option>
                      <option value="Coupe">Coupe</option>
                      <option value="Hatchback">Hatchback</option>
                      <option value="Convertible">Convertible</option>
                      <option value="Wagon">Wagon</option>
                      <option value="Van">Van</option>
                      <option value="Truck">Truck</option>
                    </select>
                  </div>

                  <div>
                    <label className="input-label">Exterior Color *</label>
                    <input
                      {...register('color', { required: 'Color is required' })}
                      type="text"
                      className="input-field"
                      placeholder="Black"
                    />
                    {errors.color && (
                      <p className="input-error">{String(errors.color.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">Interior Color</label>
                    <input
                      {...register('interiorColor')}
                      type="text"
                      className="input-field"
                      placeholder="Beige Leather"
                    />
                  </div>

                  <div>
                    <label className="input-label">Doors *</label>
                    <select {...register('doors')} className="input-field">
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                    </select>
                  </div>

                  <div>
                    <label className="input-label">Seating Capacity *</label>
                    <input
                      {...register('seatingCapacity')}
                      type="number"
                      min="2"
                      max="15"
                      className="input-field"
                      placeholder="5"
                    />
                  </div>

                  <div>
                    <label className="input-label">Previous Owners *</label>
                    <input
                      {...register('ownershipHistory')}
                      type="number"
                      min="0"
                      className="input-field"
                      placeholder="1"
                    />
                  </div>

                  <div>
                    <label className="input-label">Registration Number</label>
                    <input
                      {...register('registrationNumber')}
                      type="text"
                      className="input-field"
                      placeholder="ABC-123"
                    />
                  </div>

                  <div>
                    <label className="input-label">VIN Number</label>
                    <input
                      {...register('vinNumber')}
                      type="text"
                      className="input-field"
                      placeholder="1HGBH41JXMN109186"
                    />
                  </div>

                  <div>
                    <label className="input-label">Location</label>
                    <input
                      {...register('location')}
                      type="text"
                      className="input-field"
                      placeholder="Main Showroom"
                    />
                  </div>
                </div>
              </div>

              {/* Description and Features */}
              <div className="card">
                <h2 className="text-xl font-bold text-primary-yellow mb-4">
                  Description & Features
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="input-label">Description *</label>
                    <textarea
                      {...register('description', { required: 'Description is required' })}
                      rows={5}
                      className="input-field"
                      placeholder="Detailed description of the vehicle..."
                    />
                    {errors.description && (
                      <p className="input-error">{String(errors.description.message)}</p>
                    )}
                  </div>

                  <div>
                    <label className="input-label">
                      Features * (comma-separated)
                    </label>
                    <textarea
                      {...register('features', { required: 'Features are required' })}
                      rows={4}
                      className="input-field"
                      placeholder="Leather Seats, Sunroof, Navigation System, Parking Sensors, Backup Camera"
                    />
                    {errors.features && (
                      <p className="input-error">{String(errors.features.message)}</p>
                    )}
                    <p className="text-xs text-gray-400 mt-1">
                      Enter features separated by commas
                    </p>
                  </div>

                  <div>
                    <label className="input-label">
                      Image URLs * (minimum 3-4 images, comma-separated)
                    </label>
                    <textarea
                      {...register('imageUrls', { 
                        required: 'At least 3 images are required',
                        validate: (value: any) => {
                          const urls = value?.split(',').filter((url: string) => url.trim());
                          if (!urls || urls.length < 3) {
                            return 'Please provide at least 3 images for clear display';
                          }
                          if (urls.length > 15) {
                            return 'Maximum 15 images allowed';
                          }
                          return true;
                        }
                      })}
                      rows={4}
                      className="input-field"
                      placeholder="https://example.com/front.jpg, https://example.com/side.jpg, https://example.com/interior.jpg, https://example.com/back.jpg"
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      <strong>Required:</strong> Enter 3-4 image URLs separated by commas for optimal display on main website. First image will be the primary/featured image.
                    </p>
                    <p className="text-xs text-primary-yellow mt-1">
                      💡 Recommended: Front view, Side view, Interior, Rear view
                    </p>
                  </div>

                  <div>
                    <label className="input-label">Video URL (YouTube, etc.)</label>
                    <input
                      {...register('videoUrl')}
                      type="text"
                      className="input-field"
                      placeholder="https://youtube.com/watch?v=..."
                    />
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div className="card">
                <h2 className="text-xl font-bold text-primary-yellow mb-4">
                  Additional Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="input-label">Status *</label>
                    <select {...register('status')} className="input-field">
                      <option value="available">Available</option>
                      <option value="sold">Sold</option>
                      <option value="reserved">Reserved</option>
                      <option value="under_inspection">Under Inspection</option>
                    </select>
                  </div>

                  <div className="flex items-center space-x-6 pt-8">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        {...register('isFeatured')}
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <span className="text-gray-300">Featured Vehicle</span>
                    </label>

                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        {...register('warrantyAvailable')}
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <span className="text-gray-300">Warranty Available</span>
                    </label>
                  </div>

                  <div className="md:col-span-2">
                    <label className="input-label">Warranty Details</label>
                    <textarea
                      {...register('warrantyDetails')}
                      rows={3}
                      className="input-field"
                      placeholder="Warranty information..."
                    />
                  </div>

                  <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        {...register('serviceHistory')}
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <span className="text-gray-300">Full Service History</span>
                    </label>

                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        {...register('accidentHistory')}
                        type="checkbox"
                        className="w-4 h-4"
                      />
                      <span className="text-gray-300">Accident History</span>
                    </label>
                  </div>

                  <div>
                    <label className="input-label">Inspection Report URL</label>
                    <input
                      {...register('inspectionReport')}
                      type="text"
                      className="input-field"
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => router.back()}
                  className="btn-secondary"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner mr-2"></span>
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave className="inline mr-2" />
                      Add Vehicle
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
