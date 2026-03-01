export interface CandleData {
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
}

export async function fetchRealData(symbol: string = 'sp500', count: number = 7500): Promise<CandleData[]> {
  try {
    const filename = `/${symbol.toLowerCase()}.csv`;
    const response = await fetch(filename);
    const text = await response.text();
    
    const lines = text.trim().split('\n');
    const rawData = lines.slice(1).map(line => {
      const parts = line.split(',');
      return {
        date: new Date(parts[0]),
        open: parseFloat(parts[1]),
        high: parseFloat(parts[2]),
        low: parseFloat(parts[3]),
        close: parseFloat(parts[4])
      };
    }).filter(d => !isNaN(d.close));

    return rawData.slice(-count);
  } catch (error) {
    console.error(`Failed to fetch data for ${symbol}:`, error);
    return [];
  }
}
