import { useState, useEffect } from 'react';
import { useAzanStore } from '@/store/useAzanStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin, Search, Navigation } from 'lucide-react';
import { majorCities } from '@/data/cities';

export function LocationSearch() {
  const { setSelectedLocation } = useAzanStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<typeof majorCities>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = majorCities.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.country.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setResults(filtered);
      setShowDropdown(true);
    } else {
      setResults([]);
      setShowDropdown(false);
    }
  }, [query]);

  const handleSelect = (city: typeof majorCities[0]) => {
    setSelectedLocation({
      name: `${city.name}, ${city.country}`,
      lat: city.lat,
      lon: city.lon
    });
    setQuery('');
    setShowDropdown(false);
  };

  const handleMyLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setSelectedLocation({
            name: "Current Location",
            lat: position.coords.latitude,
            lon: position.coords.longitude
          });
        },
        () => {
          alert('Location permission blocked. Please search your city manually.');
        }
      );
    } else {
      alert('Geolocation is not supported by your browser.');
    }
  };

  return (
    <div className="space-y-4 w-full">
      <Button
        variant="glass"
        className="w-full flex items-center gap-2 justify-center"
        onClick={handleMyLocation}
      >
        <Navigation size={16} />
        My Location
      </Button>

      <div className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            placeholder="Search city..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {showDropdown && results.length > 0 && (
          <div className="absolute top-full mt-1 w-full bg-zinc-900 border border-white/10 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto">
            {results.map((city: typeof majorCities[0], idx: number) => (
              <button
                key={idx}
                className="w-full text-left px-4 py-2 text-sm hover:bg-white/10 flex items-center gap-2"
                onClick={() => handleSelect(city)}
              >
                <MapPin size={14} className="text-muted-foreground" />
                <span>{city.name}, <span className="text-muted-foreground">{city.country}</span></span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
