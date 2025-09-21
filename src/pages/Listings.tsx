import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';

const Listings = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [propertyType, setPropertyType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const properties = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$750,000',
      location: 'Downtown Heights',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2850,
      type: 'Modern Family Home'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$525,000',
      location: 'Riverside District',
      bedrooms: 3,
      bathrooms: 2,
      sqft: 2200,
      type: 'Charming Colonial'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$890,000',
      location: 'Oakwood Estates',
      bedrooms: 5,
      bathrooms: 4,
      sqft: 3400,
      type: 'Luxury Contemporary'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$425,000',
      location: 'Maple Grove',
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1950,
      type: 'Cozy Craftsman'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$675,000',
      location: 'Hillside Community',
      bedrooms: 4,
      bathrooms: 3,
      sqft: 2650,
      type: 'Contemporary Ranch'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      price: '$1,250,000',
      location: 'Executive Heights',
      bedrooms: 6,
      bathrooms: 5,
      sqft: 4200,
      type: 'Luxury Estate'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Find Your Perfect Home
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover exceptional properties in the area's most desirable neighborhoods
            </p>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search by location, property type, or features..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center justify-center px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200"
                >
                  <SlidersHorizontal className="mr-2" size={20} />
                  Filters
                </button>
              </div>

              {/* Filter Options */}
              {showFilters && (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    >
                      <option value="all">All Prices</option>
                      <option value="0-500000">Under $500,000</option>
                      <option value="500000-750000">$500,000 - $750,000</option>
                      <option value="750000-1000000">$750,000 - $1,000,000</option>
                      <option value="1000000+">$1,000,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-amber-400 focus:border-transparent"
                    >
                      <option value="all">All Types</option>
                      <option value="single-family">Single Family</option>
                      <option value="condo">Condo</option>
                      <option value="townhouse">Townhouse</option>
                      <option value="luxury">Luxury Estate</option>
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button className="w-full bg-navy-900 text-white py-2 rounded-lg font-semibold hover:bg-navy-800 transition-colors duration-200">
                      Apply Filters
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {properties.length} Properties Available
            </h2>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select className="px-3 py-1 rounded border border-gray-300 text-sm focus:ring-2 focus:ring-amber-400 focus:border-transparent">
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Square Footage</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200">
              Load More Properties
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Don't See What You're Looking For?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            I have access to exclusive listings and off-market properties. Let me help you find your perfect home.
          </p>
          <button className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors duration-200">
            Request a Custom Search
          </button>
        </div>
      </section>
    </div>
  );
};

export default Listings;