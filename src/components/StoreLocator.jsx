import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, Phone, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

function StoreLocator() {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'map'
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const { state, dispatch } = useAppContext();

  useEffect(() => {
    getCurrentLocation();
    loadNearbyStores();
  }, []);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          dispatch({ type: 'SET_LOCATION', payload: location });
        },
        (error) => {
          setLocationError('Unable to get your location. Please enable location services.');
          // Use mock location for demo
          const mockLocation = { lat: 40.7128, lng: -74.0060 }; // NYC
          setUserLocation(mockLocation);
          dispatch({ type: 'SET_LOCATION', payload: mockLocation });
        }
      );
    } else {
      setLocationError('Geolocation is not supported by this browser.');
    }
  };

  const loadNearbyStores = () => {
    // Mock store data
    const mockStores = [
      {
        id: 'store1',
        name: 'Whole Foods Market',
        address: '123 Health St, New York, NY 10001',
        distance: '0.3 miles',
        phone: '(555) 123-4567',
        hours: 'Open until 10:00 PM',
        rating: 4.5,
        hasRecommendedItems: true,
        availableItems: ['Baked Sweet Potato Chips', 'Air-Popped Popcorn'],
        image: '/api/placeholder/60/60',
      },
      {
        id: 'store2',
        name: 'Fresh Market',
        address: '456 Organic Ave, New York, NY 10002',
        distance: '0.7 miles',
        phone: '(555) 234-5678',
        hours: 'Open until 9:00 PM',
        rating: 4.2,
        hasRecommendedItems: true,
        availableItems: ['Baked Sweet Potato Chips'],
        image: '/api/placeholder/60/60',
      },
      {
        id: 'store3',
        name: 'HealthMart Grocery',
        address: '789 Wellness Blvd, New York, NY 10003',
        distance: '1.2 miles',
        phone: '(555) 345-6789',
        hours: 'Open until 11:00 PM',
        rating: 4.0,
        hasRecommendedItems: false,
        availableItems: [],
        image: '/api/placeholder/60/60',
      },
    ];

    dispatch({ type: 'SET_NEARBY_STORES', payload: mockStores });
  };

  const openDirections = (address) => {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://maps.google.com/?q=${encodedAddress}`, '_blank');
  };

  const callStore = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const stores = state.nearbyStores || [];
  const recommendations = state.recommendations || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-textPrimary">Nearby Stores</h2>
        <p className="text-textSecondary">Find your healthier snacks in stores near you</p>
      </div>

      {/* Location Status */}
      {locationError && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-yellow-800 text-sm">{locationError}</p>
        </div>
      )}

      {/* View Toggle */}
      <div className="flex bg-gray-100 rounded-lg p-1 max-w-xs">
        <button
          onClick={() => setViewMode('list')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            viewMode === 'list'
              ? 'bg-surface text-textPrimary shadow-sm'
              : 'text-textSecondary'
          }`}
        >
          List
        </button>
        <button
          onClick={() => setViewMode('map')}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            viewMode === 'map'
              ? 'bg-surface text-textPrimary shadow-sm'
              : 'text-textSecondary'
          }`}
        >
          Map
        </button>
      </div>

      {/* Recommended Items Filter */}
      {recommendations.length > 0 && (
        <div className="bg-surface rounded-lg shadow-card p-4">
          <h3 className="font-semibold text-textPrimary mb-3">Looking for these items:</h3>
          <div className="flex flex-wrap gap-2">
            {recommendations.map((item) => (
              <span key={item.id} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {item.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Store List */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {stores.map((store) => (
            <div key={store.id} className="bg-surface rounded-lg shadow-card overflow-hidden">
              <div className="p-6">
                {/* Store Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <img
                      src={store.image}
                      alt={store.name}
                      className="w-12 h-12 rounded-lg object-cover bg-gray-100"
                      onError={(e) => {
                        e.target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><rect width="48" height="48" fill="%23f3f4f6"/><text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="%236b7280" font-size="10">Store</text></svg>';
                      }}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-textPrimary">{store.name}</h3>
                      <p className="text-sm text-textSecondary mb-1">{store.address}</p>
                      <div className="flex items-center space-x-4 text-sm text-textSecondary">
                        <div className="flex items-center space-x-1">
                          <Navigation className="w-4 h-4" />
                          <span>{store.distance}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span>{store.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {store.hasRecommendedItems && (
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                      Has Items
                    </span>
                  )}
                </div>

                {/* Available Items */}
                {store.availableItems.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-textPrimary mb-2">Available recommended items:</p>
                    <div className="flex flex-wrap gap-1">
                      {store.availableItems.map((item, index) => (
                        <span key={index} className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Store Info */}
                <div className="flex items-center justify-between text-sm text-textSecondary mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{store.hours}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="w-4 h-4" />
                    <span>{store.phone}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => openDirections(store.address)}
                    className="flex-1 bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Directions</span>
                  </button>
                  <button
                    onClick={() => callStore(store.phone)}
                    className="flex-1 bg-gray-100 text-textPrimary py-2 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="bg-surface rounded-lg shadow-card overflow-hidden">
          <div className="h-96 bg-gray-100 flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto" />
              <p className="text-textSecondary">Interactive map would be integrated here</p>
              <p className="text-sm text-textSecondary">Using Google Maps or similar service</p>
            </div>
          </div>
          
          {/* Map Store List */}
          <div className="p-4 border-t border-gray-100">
            <h3 className="font-semibold text-textPrimary mb-3">Stores on Map</h3>
            <div className="space-y-2">
              {stores.slice(0, 3).map((store) => (
                <div key={store.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-medium">
                      {store.id.slice(-1)}
                    </div>
                    <div>
                      <p className="font-medium text-textPrimary text-sm">{store.name}</p>
                      <p className="text-xs text-textSecondary">{store.distance}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => openDirections(store.address)}
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* No Stores Message */}
      {stores.length === 0 && (
        <div className="bg-surface rounded-lg shadow-card p-8 text-center">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="font-semibold text-textPrimary mb-2">No stores found</h3>
          <p className="text-textSecondary">We couldn't find any stores in your area. Try expanding your search radius.</p>
        </div>
      )}
    </div>
  );
}

export default StoreLocator;