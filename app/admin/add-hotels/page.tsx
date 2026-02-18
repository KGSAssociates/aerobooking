'use client';

import { useState } from 'react';
import { collection, addDoc, writeBatch, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { sriLankaHotelsData } from '@/lib/sri-lanka-hotels-data';

export default function AddHotelsPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: number; failed: number; errors: string[] } | null>(null);

  const addHotelsToDatabase = async () => {
    setLoading(true);
    setResult(null);
    
    let successCount = 0;
    let failedCount = 0;
    const errors: string[] = [];

    try {
      // Using batched writes for better performance
      // Firestore allows max 500 operations per batch
      const batchSize = 500;
      const batches = [];
      
      for (let i = 0; i < sriLankaHotelsData.length; i += batchSize) {
        const batch = writeBatch(db);
        const batchData = sriLankaHotelsData.slice(i, i + batchSize);
        
        batchData.forEach((hotel) => {
          const docRef = doc(collection(db, 'leisure_hotels'));
          batch.set(docRef, {
            ...hotel,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
        });
        
        batches.push(batch);
      }

      // Execute all batches
      for (const batch of batches) {
        await batch.commit();
      }
      
      successCount = sriLankaHotelsData.length;
      
      setResult({
        success: successCount,
        failed: failedCount,
        errors: errors
      });
      
    } catch (error) {
      console.error('Error adding hotels:', error);
      errors.push(error instanceof Error ? error.message : 'Unknown error occurred');
      setResult({
        success: successCount,
        failed: sriLankaHotelsData.length - successCount,
        errors: errors
      });
    } finally {
      setLoading(false);
    }
  };

  const getHotelCountByCity = () => {
    const cityCounts: { [key: string]: number } = {};
    sriLankaHotelsData.forEach(hotel => {
      cityCounts[hotel.city] = (cityCounts[hotel.city] || 0) + 1;
    });
    return cityCounts;
  };

  const cityStats = getHotelCountByCity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Add Sri Lankan Hotels
            </h1>
            <p className="text-gray-600">
              Add {sriLankaHotelsData.length} hotels from {Object.keys(cityStats).length} cities to the database
            </p>
          </div>

          {/* City Statistics */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Hotels by City</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Object.entries(cityStats).map(([city, count]) => (
                <div 
                  key={city}
                  className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-4 text-center"
                >
                  <div className="text-yellow-400 text-2xl font-bold mb-1">{count}</div>
                  <div className="text-white text-sm font-semibold">{city}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="text-center mb-6">
            <button
              onClick={addHotelsToDatabase}
              disabled={loading}
              className={`
                px-8 py-4 rounded-xl font-bold text-lg
                transition-all duration-300 transform
                ${loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 hover:scale-105 shadow-lg hover:shadow-xl'
                }
                text-slate-900
              `}
            >
              {loading ? (
                <span className="flex items-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Adding Hotels...
                </span>
              ) : (
                `Add ${sriLankaHotelsData.length} Hotels to Database`
              )}
            </button>
          </div>

          {/* Result Display */}
          {result && (
            <div className={`
              rounded-xl p-6 mb-6
              ${result.failed === 0 
                ? 'bg-green-50 border-2 border-green-200' 
                : 'bg-red-50 border-2 border-red-200'
              }
            `}>
              <div className="flex items-start gap-4">
                <div className={`
                  w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                  ${result.failed === 0 ? 'bg-green-500' : 'bg-red-500'}
                `}>
                  {result.failed === 0 ? (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className={`text-xl font-bold mb-2 ${result.failed === 0 ? 'text-green-900' : 'text-red-900'}`}>
                    {result.failed === 0 ? 'Success!' : 'Completed with Errors'}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-gray-700">
                      ✅ Successfully added: <span className="font-bold text-green-700">{result.success}</span>
                    </p>
                    {result.failed > 0 && (
                      <p className="text-gray-700">
                        ❌ Failed: <span className="font-bold text-red-700">{result.failed}</span>
                      </p>
                    )}
                  </div>
                  
                  {result.errors.length > 0 && (
                    <div className="mt-4">
                      <p className="font-semibold text-red-900 mb-2">Errors:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {result.errors.map((error, index) => (
                          <li key={index} className="text-sm text-red-800">{error}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Hotel List Preview */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Hotels to be Added</h2>
            <div className="max-h-96 overflow-y-auto border-2 border-gray-200 rounded-xl">
              <table className="w-full">
                <thead className="bg-slate-800 text-white sticky top-0">
                  <tr>
                    <th className="px-4 py-3 text-left">#</th>
                    <th className="px-4 py-3 text-left">Hotel Name</th>
                    <th className="px-4 py-3 text-left">City</th>
                    <th className="px-4 py-3 text-center">Rating</th>
                    <th className="px-4 py-3 text-center">Rooms</th>
                  </tr>
                </thead>
                <tbody>
                  {sriLankaHotelsData.map((hotel, index) => (
                    <tr 
                      key={index}
                      className={`border-b border-gray-200 hover:bg-gray-50 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
                    >
                      <td className="px-4 py-3 text-gray-600">{index + 1}</td>
                      <td className="px-4 py-3 font-semibold text-gray-900">{hotel.name}</td>
                      <td className="px-4 py-3 text-gray-700">{hotel.city}</td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-lg text-sm font-semibold">
                          ⭐ {hotel.starRating}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center text-gray-700">
                        {hotel.roomTypes.reduce((sum, room) => sum + room.totalRooms, 0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Warning */}
          <div className="mt-6 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-yellow-900 font-bold text-sm">!</span>
              </div>
              <div className="text-sm text-yellow-900">
                <p className="font-semibold mb-1">Important Notes:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>This will add all hotels to your Firestore database</li>
                  <li>Make sure you have proper Firestore permissions configured</li>
                  <li>Duplicate entries may be created if you click multiple times</li>
                  <li>Consider adding logic to check for existing hotels before adding</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
