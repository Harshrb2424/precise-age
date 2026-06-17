import { useState, useEffect } from 'react';
import { calculateTemporalMetrics, type TemporalMetrics } from '../utils/temporalEngine';

export function useTemporalMetrics(dobString: string | null, lifespan: number = 75): TemporalMetrics | null {
  const [metrics, setMetrics] = useState<TemporalMetrics | null>(null);

  useEffect(() => {
    if (!dobString) {
      setMetrics(null);
      return;
    }

    const dob = new Date(dobString);
    // Validate date
    if (isNaN(dob.getTime())) {
      setMetrics(null);
      return;
    }

    let animationFrameId: number;

    const tick = () => {
      setMetrics(calculateTemporalMetrics(dob, lifespan));
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [dobString, lifespan]);

  return metrics;
}
