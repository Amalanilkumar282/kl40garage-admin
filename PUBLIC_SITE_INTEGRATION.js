/**
 * PUBLIC WEBSITE API INTEGRATION EXAMPLES
 * 
 * These are example functions you can use in your public website
 * to fetch and display vehicles from the admin panel database.
 * 
 * Adapt these examples based on your public site's framework
 * (Next.js, React, Vue, vanilla JS, etc.)
 */

// ============================================
// 1. FETCH ALL AVAILABLE VEHICLES
// ============================================

/**
 * Get all available vehicles for listing page
 * Usage: Display on /malik-cars page
 */
async function fetchAvailableVehicles() {
  try {
    const response = await fetch('/api/vehicles?status=available&limit=100');
    const data = await response.json();
    
    if (data.success) {
      return data.data; // Array of vehicles
    }
    return [];
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    return [];
  }
}

// Example usage in React/Next.js component:
/*
function MalikCarsPage() {
  const [vehicles, setVehicles] = useState([]);
  
  useEffect(() => {
    fetchAvailableVehicles().then(setVehicles);
  }, []);
  
  return (
    <div>
      <h1>Premium Vehicles</h1>
      <div className="grid grid-cols-3 gap-6">
        {vehicles.map(vehicle => (
          <VehicleCard key={vehicle._id} vehicle={vehicle} />
        ))}
      </div>
    </div>
  );
}
*/


// ============================================
// 2. FETCH FEATURED VEHICLES
// ============================================

/**
 * Get featured vehicles for homepage showcase
 * Usage: Display on homepage hero section
 */
async function fetchFeaturedVehicles() {
  try {
    const response = await fetch('/api/vehicles?isFeatured=true&status=available&limit=6');
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error('Error fetching featured vehicles:', error);
    return [];
  }
}

// Example usage:
/*
<section className="featured-vehicles">
  <h2>Featured Premium Vehicles</h2>
  {featuredVehicles.map(vehicle => (
    <div key={vehicle._id} className="vehicle-card">
      <img src={vehicle.images[0]?.url} alt={vehicle.title} />
      <h3>{vehicle.title}</h3>
      <p>${vehicle.price.toLocaleString()}</p>
      <a href={`/malik-cars/${vehicle.slug}`}>View Details</a>
    </div>
  ))}
</section>
*/


// ============================================
// 3. FETCH SINGLE VEHICLE BY SLUG
// ============================================

/**
 * Get vehicle details by slug
 * Usage: Display on /malik-cars/[slug] detail page
 */
async function fetchVehicleBySlug(slug) {
  try {
    const response = await fetch(`/api/vehicles/slug/${slug}`);
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    return null;
  }
}

// Note: You'll need to add this route to your admin panel:
/*
// In app/api/vehicles/slug/[slug]/route.ts
export async function GET(request, { params }) {
  const vehicle = await Vehicle.findOne({ slug: params.slug, status: 'available' });
  return NextResponse.json({ success: true, data: vehicle });
}
*/


// ============================================
// 4. SEARCH AND FILTER VEHICLES
// ============================================

/**
 * Search vehicles with filters
 * Usage: Search/filter functionality on listing page
 */
async function searchVehicles(filters) {
  const params = new URLSearchParams();
  
  if (filters.search) params.append('search', filters.search);
  if (filters.brand) params.append('brand', filters.brand);
  if (filters.minPrice) params.append('minPrice', filters.minPrice);
  if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
  if (filters.year) params.append('year', filters.year);
  if (filters.fuelType) params.append('fuelType', filters.fuelType);
  if (filters.bodyType) params.append('bodyType', filters.bodyType);
  
  params.append('status', 'available');
  
  try {
    const response = await fetch(`/api/vehicles?${params.toString()}`);
    const data = await response.json();
    
    if (data.success) {
      return data.data;
    }
    return [];
  } catch (error) {
    console.error('Error searching vehicles:', error);
    return [];
  }
}

// Example usage:
/*
const filters = {
  brand: 'BMW',
  minPrice: 30000,
  maxPrice: 60000,
  year: 2020,
  fuelType: 'Petrol'
};

const results = await searchVehicles(filters);
*/


// ============================================
// 5. INCREMENT VEHICLE VIEWS
// ============================================

/**
 * Increment view count when someone visits a vehicle page
 * Call this when vehicle detail page loads
 */
async function incrementVehicleViews(vehicleId) {
  try {
    await fetch(`/api/vehicles/${vehicleId}/view`, {
      method: 'POST'
    });
  } catch (error) {
    console.error('Error incrementing views:', error);
  }
}

// Note: Add this route to your admin panel:
/*
// In app/api/vehicles/[id]/view/route.ts
export async function POST(request, { params }) {
  await Vehicle.findByIdAndUpdate(params.id, { $inc: { views: 1 } });
  return NextResponse.json({ success: true });
}
*/


// ============================================
// 6. SUBMIT CUSTOMER INQUIRY
// ============================================

/**
 * Submit customer inquiry about a vehicle
 * Usage: Contact/inquiry form on vehicle detail page
 */
async function submitInquiry(inquiryData) {
  try {
    const response = await fetch('/api/inquiries', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inquiryData)
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error submitting inquiry:', error);
    return { success: false, error: 'Failed to submit inquiry' };
  }
}

// Example usage:
/*
<form onSubmit={async (e) => {
  e.preventDefault();
  const formData = {
    vehicleId: vehicle._id,
    customerName: e.target.name.value,
    customerEmail: e.target.email.value,
    customerPhone: e.target.phone.value,
    message: e.target.message.value
  };
  
  const result = await submitInquiry(formData);
  
  if (result.success) {
    alert('Inquiry submitted successfully!');
  } else {
    alert('Failed to submit inquiry');
  }
}}>
  <input name="name" placeholder="Your Name" required />
  <input name="email" type="email" placeholder="Email" required />
  <input name="phone" placeholder="Phone" required />
  <textarea name="message" placeholder="Message" required />
  <button type="submit">Send Inquiry</button>
</form>
*/

// Note: Add this route to your admin panel:
/*
// In app/api/inquiries/route.ts
export async function POST(request) {
  const body = await request.json();
  
  const inquiry = await Inquiry.create(body);
  
  // Also increment inquiry count on vehicle
  await Vehicle.findByIdAndUpdate(body.vehicleId, { $inc: { inquiries: 1 } });
  
  return NextResponse.json({ success: true, data: inquiry });
}
*/


// ============================================
// 7. GET VEHICLE BRANDS
// ============================================

/**
 * Get all unique brands for filter dropdown
 */
async function getVehicleBrands() {
  try {
    const response = await fetch('/api/vehicles/brands');
    const data = await response.json();
    
    if (data.success) {
      return data.data; // Array of brand names
    }
    return [];
  } catch (error) {
    console.error('Error fetching brands:', error);
    return [];
  }
}


// ============================================
// 8. COMPLETE VEHICLE CARD COMPONENT
// ============================================

/**
 * Reusable vehicle card component
 * Use this in your listing pages
 */
/*
function VehicleCard({ vehicle }) {
  return (
    <div className="vehicle-card" style={{
      background: '#1a1a1a',
      borderRadius: '12px',
      overflow: 'hidden',
      border: '1px solid #333',
      transition: 'all 0.3s'
    }}>
      {/* Primary Image *\/}
      <div style={{ position: 'relative', height: '200px' }}>
        <img 
          src={vehicle.images.find(img => img.isPrimary)?.url || vehicle.images[0]?.url}
          alt={vehicle.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        
        {/* Status Badge *\/}
        <span style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          background: vehicle.status === 'available' ? '#10b981' : '#dc2626',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '5px',
          fontSize: '12px',
          fontWeight: 'bold'
        }}>
          {vehicle.status.toUpperCase()}
        </span>
        
        {/* Featured Badge *\/}
        {vehicle.isFeatured && (
          <span style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: 'linear-gradient(135deg, #FFD700 0%, #F97316 100%)',
            color: '#000',
            padding: '5px 10px',
            borderRadius: '5px',
            fontSize: '12px',
            fontWeight: 'bold'
          }}>
            ⭐ FEATURED
          </span>
        )}
      </div>
      
      {/* Vehicle Info *\/}
      <div style={{ padding: '20px' }}>
        <h3 style={{ 
          color: '#FFD700', 
          fontSize: '18px', 
          fontWeight: 'bold',
          marginBottom: '10px'
        }}>
          {vehicle.title}
        </h3>
        
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          marginBottom: '10px',
          color: '#999'
        }}>
          <span>{vehicle.year}</span>
          <span>{vehicle.mileage.toLocaleString()} km</span>
          <span>{vehicle.fuelType}</span>
        </div>
        
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '15px'
        }}>
          <div>
            {vehicle.originalPrice && (
              <p style={{ 
                color: '#999', 
                textDecoration: 'line-through',
                fontSize: '14px' 
              }}>
                ${vehicle.originalPrice.toLocaleString()}
              </p>
            )}
            <p style={{ 
              color: '#FFD700', 
              fontSize: '24px', 
              fontWeight: 'bold' 
            }}>
              ${vehicle.price.toLocaleString()}
            </p>
          </div>
          
          <a 
            href={`/malik-cars/${vehicle.slug}`}
            style={{
              background: 'linear-gradient(135deg, #FFD700 0%, #F97316 100%)',
              color: '#000',
              padding: '10px 20px',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold',
              transition: 'opacity 0.3s'
            }}
            onMouseOver={(e) => e.target.style.opacity = '0.9'}
            onMouseOut={(e) => e.target.style.opacity = '1'}
          >
            View Details →
          </a>
        </div>
      </div>
    </div>
  );
}
*/


// ============================================
// 9. COMPLETE VEHICLE DETAIL PAGE
// ============================================

/**
 * Complete vehicle detail page implementation
 */
/*
async function VehicleDetailPage({ slug }) {
  const vehicle = await fetchVehicleBySlug(slug);
  
  if (!vehicle) {
    return <div>Vehicle not found</div>;
  }
  
  // Increment view count
  incrementVehicleViews(vehicle._id);
  
  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Image Gallery *\/}
      <div style={{ marginBottom: '40px' }}>
        <ImageGallery images={vehicle.images} />
      </div>
      
      {/* Vehicle Header *\/}
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ 
          fontSize: '36px', 
          fontWeight: 'bold',
          color: '#FFD700',
          marginBottom: '10px'
        }}>
          {vehicle.title}
        </h1>
        
        <div style={{ display: 'flex', gap: '20px', fontSize: '18px', color: '#999' }}>
          <span>🚗 {vehicle.brand}</span>
          <span>📅 {vehicle.year}</span>
          <span>⛽ {vehicle.fuelType}</span>
          <span>🎨 {vehicle.color}</span>
        </div>
      </div>
      
      {/* Price Section *\/}
      <div style={{ 
        background: 'linear-gradient(135deg, #FFD700 0%, #F97316 100%)',
        padding: '30px',
        borderRadius: '12px',
        marginBottom: '30px'
      }}>
        <p style={{ fontSize: '14px', color: '#000', marginBottom: '5px' }}>
          Starting Price
        </p>
        <p style={{ fontSize: '48px', fontWeight: 'bold', color: '#000' }}>
          ${vehicle.price.toLocaleString()}
        </p>
        {vehicle.originalPrice && (
          <p style={{ fontSize: '18px', color: '#000', opacity: 0.7 }}>
            Was: ${vehicle.originalPrice.toLocaleString()}
          </p>
        )}
      </div>
      
      {/* Key Specifications *\/}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <SpecCard label="Mileage" value={`${vehicle.mileage.toLocaleString()} km`} />
        <SpecCard label="Transmission" value={vehicle.transmission} />
        <SpecCard label="Engine" value={vehicle.engineCapacity} />
        <SpecCard label="Body Type" value={vehicle.bodyType} />
        <SpecCard label="Doors" value={vehicle.doors} />
        <SpecCard label="Seats" value={vehicle.seatingCapacity} />
        <SpecCard label="Condition" value={vehicle.condition} />
        <SpecCard label="Owners" value={vehicle.ownershipHistory} />
      </div>
      
      {/* Description *\/}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#FFD700', marginBottom: '15px' }}>
          Description
        </h2>
        <p style={{ color: '#ccc', lineHeight: '1.8' }}>
          {vehicle.description}
        </p>
      </div>
      
      {/* Features *\/}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#FFD700', marginBottom: '15px' }}>
          Features & Amenities
        </h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '10px'
        }}>
          {vehicle.features.map((feature, index) => (
            <div key={index} style={{ 
              background: '#1a1a1a',
              padding: '15px',
              borderRadius: '8px',
              border: '1px solid #333'
            }}>
              ✓ {feature}
            </div>
          ))}
        </div>
      </div>
      
      {/* Inquiry Form *\/}
      <InquiryForm vehicleId={vehicle._id} vehicleTitle={vehicle.title} />
    </div>
  );
}
*/


// ============================================
// 10. INTEGRATION CHECKLIST
// ============================================

/**
 * PUBLIC SITE INTEGRATION CHECKLIST
 * 
 * [ ] 1. Create /malik-cars page for vehicle listing
 * [ ] 2. Create /malik-cars/[slug] page for vehicle details
 * [ ] 3. Add featured vehicles section on homepage
 * [ ] 4. Implement search and filter functionality
 * [ ] 5. Create VehicleCard component
 * [ ] 6. Create inquiry form component
 * [ ] 7. Add API routes for fetching vehicles
 * [ ] 8. Add API route for submitting inquiries
 * [ ] 9. Add API route for incrementing views
 * [ ] 10. Style pages with provided color theme
 * [ ] 11. Add image gallery/carousel for detail page
 * [ ] 12. Implement responsive design
 * [ ] 13. Add meta tags for SEO
 * [ ] 14. Test all functionality
 * [ ] 15. Deploy and test in production
 */

module.exports = {
  fetchAvailableVehicles,
  fetchFeaturedVehicles,
  fetchVehicleBySlug,
  searchVehicles,
  incrementVehicleViews,
  submitInquiry,
  getVehicleBrands
};
