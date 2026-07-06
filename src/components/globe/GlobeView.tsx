import { useEffect, useRef, useState, useMemo } from 'react';
import Globe from 'react-globe.gl';
import { useAzanStore } from '@/store/useAzanStore';
import { generateWavefronts } from '@/lib/wavefront';

const colorMap = {
  fajr: '#06b6d4',
  dhuhr: '#eab308',
  asr: '#22c55e',
  maghrib: '#f97316',
  isha: '#a855f7',
};

export function GlobeView() {
  const globeEl = useRef<any>(null);
  const { simulatedTime, selectedLocation, prayerLayers } = useAzanStore();
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [isGlobeReady, setIsGlobeReady] = useState(false);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update Globe View to Selected Location
  useEffect(() => {
    if (selectedLocation && globeEl.current && isGlobeReady) {
      globeEl.current.pointOfView({
        lat: selectedLocation.lat,
        lng: selectedLocation.lon,
        altitude: 1.5
      }, 1000);
    }
  }, [selectedLocation, isGlobeReady]);

  // Generate continuous paths for the wavefronts
  const pathsData = useMemo(() => {
    const fronts = generateWavefronts(simulatedTime);
    const paths: any[] = [];

    for (const [prayer, points] of Object.entries(fronts)) {
      if (prayerLayers[prayer as keyof typeof prayerLayers] && points.length > 0) {
        // Sort points by latitude to form a continuous line north-to-south
        const sorted = [...points].sort((a, b) => b.lat - a.lat);

        // Split into chunks if there's a huge longitude jump (e.g., crossing the dateline)
        let currentChunk = [sorted[0]];
        const chunks = [currentChunk];

        for (let i = 1; i < sorted.length; i++) {
          const prev = sorted[i - 1];
          const curr = sorted[i];
          if (Math.abs(curr.lng - prev.lng) > 90) { // Large jump
            currentChunk = [curr];
            chunks.push(currentChunk);
          } else {
            currentChunk.push(curr);
          }
        }

        chunks.forEach((chunk, i) => {
          if (chunk.length > 1) {
            paths.push({
              id: `${prayer}-${i}`,
              prayer,
              color: colorMap[prayer as keyof typeof colorMap],
              coords: chunk.map(p => [p.lat, p.lng, 0.01]) // [lat, lng, alt]
            });
          }
        });
      }
    }
    return paths;
  }, [simulatedTime, prayerLayers]);

  // Marker for Selected Location
  const markersData = useMemo(() => {
    if (!selectedLocation) return [];
    return [{
      lat: selectedLocation.lat,
      lng: selectedLocation.lon,
      size: 0.1,
      color: 'red'
    }];
  }, [selectedLocation]);

  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      <Globe
        ref={globeEl}
        onGlobeReady={() => {
          setIsGlobeReady(true);
          if (globeEl.current) {
            const controls = globeEl.current.controls();
            controls.autoRotate = true;
            controls.autoRotateSpeed = 0.5;
          }
        }}
        width={windowSize.width}
        height={windowSize.height}
        globeImageUrl="https://unpkg.com/three-globe/example/img/earth-night.jpg"
        backgroundImageUrl="https://unpkg.com/three-globe/example/img/night-sky.png"

        // Location Markers
        pointsData={markersData}
        pointColor="color"
        pointAltitude="size"
        pointRadius={0.5}
        pointsMerge={false}

        // Wavefront Paths
        pathsData={pathsData}
        pathPoints="coords"
        pathColor={(d: any) => [d.color, d.color]} // from, to
        pathPointLat={(p: any) => p[0]}
        pathPointLng={(p: any) => p[1]}
        pathPointAlt={(p: any) => p[2]}
        pathResolution={2}
        pathStroke={2}
        pathDashLength={0.1}
        pathDashGap={0.05}
        pathDashAnimateTime={2000} // Flow animation along the wave
      />
    </div>
  );
}
