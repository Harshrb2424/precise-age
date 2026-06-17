// Precise calculation engine for time.harshrb.in

export const MILLISECONDS_IN_YEAR = 365.2425 * 24 * 60 * 60 * 1000;

export interface TemporalMetrics {
  preciseAge: number;
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  daysLived: number;
  hoursLived: number;
  minutesLived: number;
  secondsLived: number;
  yearProgress: number;
  daysIntoYear: number;
  totalDaysInYear: number;
  lifeProgress: number;
  yearsRemaining: number;
  nextBirthday: {
    date: Date;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
}

export interface PlanetAge {
  name: string;
  orbitalPeriod: number; // in Earth years
  age: number;
}

export const PLANETARY_PERIODS = [
  { name: 'Mercury', orbitalPeriod: 0.2408467 },
  { name: 'Venus', orbitalPeriod: 0.61519726 },
  { name: 'Mars', orbitalPeriod: 1.8808158 },
  { name: 'Jupiter', orbitalPeriod: 11.862615 },
  { name: 'Saturn', orbitalPeriod: 29.447498 },
  { name: 'Uranus', orbitalPeriod: 84.016846 },
  { name: 'Neptune', orbitalPeriod: 164.79132 },
];

export function calculateTemporalMetrics(dob: Date, lifespan: number = 79): TemporalMetrics {
  const now = new Date();
  const diffMs = now.getTime() - dob.getTime();
  
  // Precise decimal age
  const preciseAge = Math.max(0, diffMs / MILLISECONDS_IN_YEAR);
  
  // Standard breakdown (years, months, days, etc.)
  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();
  
  if (days < 0) {
    // Get last day of previous month
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months--;
  }
  
  if (months < 0) {
    months += 12;
    years--;
  }

  // Exact time components
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  // Accumulatives
  const daysLived = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const hoursLived = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60)));
  const minutesLived = Math.max(0, Math.floor(diffMs / (1000 * 60)));
  const secondsLived = Math.max(0, Math.floor(diffMs / 1000));

  // Year progress
  const currentYear = now.getFullYear();
  const startOfYear = new Date(currentYear, 0, 1);
  const endOfYear = new Date(currentYear + 1, 0, 1);
  const totalMsInYear = endOfYear.getTime() - startOfYear.getTime();
  const msPassedInYear = now.getTime() - startOfYear.getTime();
  const yearProgress = (msPassedInYear / totalMsInYear) * 100;
  
  const daysIntoYear = Math.floor(msPassedInYear / (1000 * 60 * 60 * 24));
  const totalDaysInYear = Math.floor(totalMsInYear / (1000 * 60 * 60 * 24));

  // Life progress
  const lifeProgress = Math.min(100, Math.max(0, (preciseAge / lifespan) * 100));
  const yearsRemaining = Math.max(0, lifespan - preciseAge);

  // Next Birthday countdown
  let nextBdayYear = currentYear;
  let nextBday = new Date(nextBdayYear, dob.getMonth(), dob.getDate());
  
  // If birthday already passed this year, set next birthday to next year
  if (nextBday.getTime() < now.getTime()) {
    nextBdayYear++;
    nextBday = new Date(nextBdayYear, dob.getMonth(), dob.getDate());
  }
  
  const bdayDiffMs = nextBday.getTime() - now.getTime();
  
  const bdayDays = Math.max(0, Math.floor(bdayDiffMs / (1000 * 60 * 60 * 24)));
  const bdayHours = Math.max(0, Math.floor((bdayDiffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
  const bdayMinutes = Math.max(0, Math.floor((bdayDiffMs % (1000 * 60 * 60)) / (1000 * 60)));
  const bdaySeconds = Math.max(0, Math.floor((bdayDiffMs % (1000 * 60)) / 1000));

  return {
    preciseAge,
    years,
    months,
    days,
    hours,
    minutes,
    seconds,
    daysLived,
    hoursLived,
    minutesLived,
    secondsLived,
    yearProgress,
    daysIntoYear,
    totalDaysInYear,
    lifeProgress,
    yearsRemaining,
    nextBirthday: {
      date: nextBday,
      days: bdayDays,
      hours: bdayHours,
      minutes: bdayMinutes,
      seconds: bdaySeconds
    }
  };
}

export function calculatePlanetAges(earthAge: number): PlanetAge[] {
  return PLANETARY_PERIODS.map(planet => ({
    name: planet.name,
    orbitalPeriod: planet.orbitalPeriod,
    age: earthAge / planet.orbitalPeriod,
  }));
}
