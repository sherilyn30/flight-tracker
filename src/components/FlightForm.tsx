'use client';

import { useState } from 'react';
import './FlightForm.css';

interface FlightFormProps {
  onSearch: (flightNo: string) => void;
  isLoading: boolean;
}

export default function FlightForm({ onSearch, isLoading }: FlightFormProps) {
  const [flightNo, setFlightNo] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (flightNo.trim()) {
      onSearch(flightNo.trim());
    }
  };

  return (
    <form className="flight-form animate-fade-in" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          value={flightNo}
          onChange={(e) => setFlightNo(e.target.value)}
          placeholder="Enter Flight Number (e.g. AA123)"
          className="flight-input"
          required
        />
        <button type="submit" className="search-btn" disabled={isLoading}>
          {isLoading ? (
             <span className="spinner"></span>
          ) : (
            'Track Flight'
          )}
        </button>
      </div>
    </form>
  );
}
