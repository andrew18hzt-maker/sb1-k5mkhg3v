import React from 'react';
import { MapPin, School, Coffee, ShoppingBag, Car, TreePine } from 'lucide-react';
import NeighborhoodCard from '../components/NeighborhoodCard';

const Neighborhoods = () => {
  const neighborhoods = [
    {
      name: 'Downtown Heights',
      image: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Urban living with modern amenities, walkable streets, and vibrant nightlife. Perfect for professionals and young families.',
      highlights: ['Top-rated schools', 'Walking distance to shops', 'Public transit access', 'Vibrant dining scene'],
      averagePrice: '$650,000',
      demographics: 'Young professionals, families',
      commute: '15 min to downtown',
      features: [
        { icon: School, label: 'Excellent Schools' },
        { icon: Coffee, label: 'Cafes & Restaurants' },
        { icon: Car, label: 'Easy Commute' },
        { icon: ShoppingBag, label: 'Shopping Centers' }
      ]
    },
    {
      name: 'Riverside District',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Family-friendly community with parks, excellent schools, and quiet tree-lined streets. Great for growing families.',
      highlights: ['Family-oriented', 'Beautiful parks', 'Safe neighborhood', 'Community events'],
      averagePrice: '$485,000',
      demographics: 'Families with children',
      commute: '20 min to downtown',
      features: [
        { icon: TreePine, label: 'Parks & Recreation' },
        { icon: School, label: 'Top Schools' },
        { icon: MapPin, label: 'Quiet Streets' },
        { icon: Coffee, label: 'Local Businesses' }
      ]
    },
    {
      name: 'Oakwood Estates',
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Luxury homes with spacious lots, privacy, and upscale amenities. Perfect for those seeking elegance and exclusivity.',
      highlights: ['Luxury living', 'Large lots', 'Golf course nearby', 'Gated community'],
      averagePrice: '$950,000',
      demographics: 'Executives, empty nesters',
      commute: '25 min to downtown',
      features: [
        { icon: TreePine, label: 'Golf Course' },
        { icon: MapPin, label: 'Gated Community' },
        { icon: Car, label: 'Private Driveways' },
        { icon: ShoppingBag, label: 'Upscale Shopping' }
      ]
    },
    {
      name: 'Maple Grove',
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Charming suburban community with historic homes, mature trees, and a strong sense of community.',
      highlights: ['Historic charm', 'Mature landscaping', 'Community center', 'Farmers market'],
      averagePrice: '$425,000',
      demographics: 'Diverse age groups',
      commute: '18 min to downtown',
      features: [
        { icon: TreePine, label: 'Mature Trees' },
        { icon: Coffee, label: 'Local Markets' },
        { icon: School, label: 'Good Schools' },
        { icon: MapPin, label: 'Historic District' }
      ]
    },
    {
      name: 'Hillside Community',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Modern development with contemporary homes, mountain views, and recreational facilities.',
      highlights: ['Mountain views', 'New construction', 'Recreation center', 'Hiking trails'],
      averagePrice: '$575,000',
      demographics: 'Active professionals',
      commute: '22 min to downtown',
      features: [
        { icon: TreePine, label: 'Hiking Trails' },
        { icon: MapPin, label: 'Mountain Views' },
        { icon: Coffee, label: 'Modern Amenities' },
        { icon: Car, label: 'New Roads' }
      ]
    },
    {
      name: 'Executive Heights',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Premium neighborhood with executive homes, manicured landscapes, and exclusive amenities.',
      highlights: ['Executive homes', 'Manicured lots', 'Country club', 'Tennis courts'],
      averagePrice: '$1,150,000',
      demographics: 'High-income professionals',
      commute: '30 min to downtown',
      features: [
        { icon: TreePine, label: 'Country Club' },
        { icon: Car, label: 'Private Roads' },
        { icon: ShoppingBag, label: 'Exclusive Shopping' },
        { icon: MapPin, label: 'Gated Entry' }
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Explore Local Communities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the unique character, amenities, and lifestyle each neighborhood offers. 
            Find the perfect community that matches your preferences and budget.
          </p>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {neighborhoods.map((neighborhood, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img
                    src={neighborhood.image}
                    alt={neighborhood.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Avg. {neighborhood.averagePrice}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">{neighborhood.name}</h3>
                  <p className="text-gray-600 mb-4">{neighborhood.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-gray-700">
                    <div>
                      <span className="font-medium">Demographics:</span>
                      <br />
                      {neighborhood.demographics}
                    </div>
                    <div>
                      <span className="font-medium">Commute:</span>
                      <br />
                      {neighborhood.commute}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {neighborhood.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <feature.icon className="text-amber-600 mr-2" size={16} />
                        {feature.label}
                      </div>
                    ))}
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
                    <div className="grid grid-cols-1 gap-1">
                      {neighborhood.highlights.map((highlight, highlightIndex) => (
                        <div key={highlightIndex} className="flex items-center text-sm text-gray-700">
                          <div className="w-2 h-2 bg-amber-600 rounded-full mr-2"></div>
                          {highlight}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors duration-200">
                    View Homes in {neighborhood.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Explore These Communities?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Let me show you around and help you find the perfect neighborhood for your lifestyle and budget.
          </p>
          <button className="bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors duration-200">
            Schedule a Neighborhood Tour
          </button>
        </div>
      </section>
    </div>
  );
};

export default Neighborhoods;