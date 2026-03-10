'use client';

import './FlightResult.css';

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

interface FlightResultProps {
  data: FlightData | null;
  error?: string | null;
}

export default function FlightResult({ data, error }: FlightResultProps) {
  if (error) {
    return (
      <div className="error-container animate-fade-in glass-panel">
        <p>{error}</p>
      </div>
    );
  }

  if (!data) return null;

  const generateCalendarLink = () => {
    const formatCalDate = (dateStr: string) => {
      const d = new Date(dateStr);
      return d.toISOString().replace(/-|:|\.\d\d\d/g, '');
    };
    const startTime = formatCalDate(data.departure.time);
    const endTime = formatCalDate(data.arrival.time);
    const title = `Flight ${data.flightNumber} to ${data.arrival.city}`;
    const location = `${data.departure.airport} to ${data.arrival.airport}`;
    const details = `Flight ${data.flightNumber}\nStatus: ${data.status.replace('_', ' ')}\nDeparture: ${data.departure.city} (${data.departure.airport})\nArrival: ${data.arrival.city} (${data.arrival.airport})`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startTime}/${endTime}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
  };

  const formatTime = (timeStr: string) => {
    const d = new Date(timeStr);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const formatDate = (timeStr: string) => {
    const d = new Date(timeStr);
    return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <a href={generateCalendarLink()} target="_blank" rel="noopener noreferrer" className="flight-result glass-panel animate-fade-in">
      <div className="result-header">
        <div className="flight-number">
          <span className="label">Flight</span>
          <h2>{data.flightNumber}</h2>
        </div>
        <div className="flight-status badge-success">
          {data.status.replace('_', ' ')}
        </div>
      </div>

      <div className="timeline-container">
        <div className="location-box departure">
          <span className="city">{data.departure.city} ({data.departure.airport})</span>
          <span className="time">{formatTime(data.departure.time)}</span>
          <span className="date">{formatDate(data.departure.time)}</span>
          <span className="timezone text-secondary">{data.departure.timezone}</span>
        </div>

        <div className="flight-path">
          <div className="line"></div>
          <div className="plane-icon">✈</div>
        </div>

        <div className="location-box arrival">
          <span className="city">{data.arrival.city} ({data.arrival.airport})</span>
          <span className="time">{formatTime(data.arrival.time)}</span>
          <span className="date">{formatDate(data.arrival.time)}</span>
          <span className="timezone text-secondary">{data.arrival.timezone}</span>
        </div>
      </div>
    </a>
  );
}
