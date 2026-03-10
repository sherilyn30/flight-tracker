interface FlightData {
  flightNumber: string;
  status: string;
  departure: {
    airport: string;
    city: string;
    time: string;
    timezone: string;
  };
  arrival: {
    airport: string;
    city: string;
    time: string;
    timezone: string;
  };                    
}

export async function fetchFlightData(flightQuery: string): Promise<FlightData | { error: string, status: number }> {
  // get API key from environment
  const API_KEY = process.env.AVIATION_STACK_API_KEY;

  if (!API_KEY) {
    return { error: 'Aviation Stack API key is not configured in .env.local', status: 500 };
  }

  const apiUrl = `http://api.aviationstack.com/v1/flights?access_key=${API_KEY}&flight_iata=${encodeURIComponent(flightQuery)}`;
  
  try {
    const response = await fetch(apiUrl);
    const result = await response.json();

    if (result.error) {
      console.error('Aviation Stack API Error:', result.error);
      return { error: 'Failed to fetch flight data from provider', status: 502 };
    }

    if (!result.data || result.data.length === 0) {
      return { error: 'No flights found for this flight number.', status: 404 };
    }

    const flight = result.data[0];

    const getCityFromTimezone = (tz: string | null, fallback: string | null) => {
      if (!tz) return fallback || 'Unknown';
      const parts = tz.split('/');
      if (parts.length > 1) {
        return parts[1].replace(/_/g, ' ');
      }
      return fallback || 'Unknown';
    };

    const mappedData: FlightData = {
      flightNumber: flight.flight?.iata || flightQuery.toUpperCase(),
      status: flight.flight_status ? flight.flight_status.toUpperCase() : 'UNKNOWN',
      departure: {
        airport: flight.departure?.iata || flight.departure?.icao || 'N/A',
        city: getCityFromTimezone(flight.departure?.timezone, flight.departure?.airport),
        time: flight.departure?.estimated || flight.departure?.scheduled || new Date().toISOString(),
        timezone: flight.departure?.timezone || 'UTC'
      },
      arrival: {
        airport: flight.arrival?.iata || flight.arrival?.icao || 'N/A',
        city: getCityFromTimezone(flight.arrival?.timezone, flight.arrival?.airport),
        time: flight.arrival?.estimated || flight.arrival?.scheduled || new Date().toISOString(),
        timezone: flight.arrival?.timezone || 'UTC'
      }
    };

    return mappedData;

  } catch (err: any) {
    console.error('Error fetching flight API:', err);
    return { error: 'Internal server error while fetching flight data.', status: 500 };
  }
}
