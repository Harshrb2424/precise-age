// Wikipedia "On This Day" API client

export interface HistoricalEvent {
  year: number;
  text: string;
}

const cache: Record<string, HistoricalEvent[]> = {};

export async function fetchBirthdayEvents(month: number, day: number): Promise<HistoricalEvent[]> {
  const cacheKey = `${month}/${day}`;
  if (cache[cacheKey]) {
    return cache[cacheKey];
  }

  try {
    const url = `https://en.wikipedia.org/api/rest_v1/feed/onthisday/all/${month}/${day}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Wikipedia API error: ${response.statusText}`);
    }
    const data = await response.json();
    
    // Extract events (usually in data.selected or data.events)
    const rawEvents = data.selected || data.events || [];
    
    // Map and sort events (newest first or oldest first; let's do newest first or standard top ones)
    const events: HistoricalEvent[] = rawEvents
      .map((ev: any) => ({
        year: ev.year,
        text: ev.text
      }))
      .sort((a: any, b: any) => b.year - a.year) // Newest first
      .slice(0, 8); // Keep top 8 events
      
    cache[cacheKey] = events;
    return events;
  } catch (error) {
    console.error('Failed to fetch historical events:', error);
    // Fallback static facts if offline or API fails
    return [
      { year: 2011, text: "SpaceX launched its first spacecraft, Dragon" },
      { year: 2002, text: "India and Pakistan agreed to a ceasefire" },
      { year: 1997, text: "J.K. Rowling's \"Harry Potter and the Philosopher's Stone\" was released in the UK" },
      { year: 1860, text: "Abraham Lincoln gave his \"Important National Interest\" speech" }
    ];
  }
}
