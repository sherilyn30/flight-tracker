import { NextResponse } from 'next/server';
import { fetchFlightData } from '@/utils/aviationStack';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const flightNo = searchParams.get('flightNumber');

  if (!flightNo) {
    return NextResponse.json({ error: 'Flight number is required' }, { status: 400 });
  }

  // Validate that the input is a full flight number (e.g., AA1004)
  // Usually an airline code (2-3 chars) followed by 1 to 4 digits.
  const fullFlightRegex = /^[A-Za-z]{2,3}\d{1,4}$/;
  if (!fullFlightRegex.test(flightNo)) {
    return NextResponse.json(
      { error: 'Please enter a valid full flight number (e.g., AA1004).' },
      { status: 400 }
    );
  }

  const flightData = await fetchFlightData(flightNo);

  if ('error' in flightData) {
    return NextResponse.json({ error: flightData.error }, { status: flightData.status });
  }

  return NextResponse.json(flightData);
}
