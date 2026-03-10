'use client';

import { useState } from 'react';
import FlightForm from '@/components/FlightForm';
import FlightResult from '@/components/FlightResult';

export default function Home() {
  const [flightData, setFlightData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (flightNo: string) => {
    setIsLoading(true);
    setError(null);
    setFlightData(null);  

    try {
      const res = await fetch(`/api/flights?flightNumber=${encodeURIComponent(flightNo)}`);
      if (!res.ok) {
         const data = await res.json().catch(() => null);
         if (data?.error) throw new Error(data.error);
         throw new Error('Failed to fetch flight data. Please try another flight.');
      }
      
      const data = await res.json();
      if (data.error) {
        throw new Error(data.error);
      }
      
      setFlightData(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="hero animate-fade-in" style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '2rem' }}>
        <h1>Welcome to <span className="text-gradient">SkySight</span></h1>
        <p className="subtitle">Real-time flight tracking with unparalleled precision.</p>
        <FlightForm onSearch={handleSearch} isLoading={isLoading} />
      </div>

      <FlightResult data={flightData} error={error} />
    </div>
  );
}
