import React, { createContext, useContext, useState } from 'react';
import { ThemeMode } from '../theme/colors';

export interface Stop {
  id: string;
  time: string;
  title: string;
  note: string;
  done?: boolean;
}

export interface DayPlan {
  day: number;
  label: string;
  stops: Stop[];
}

export interface Story {
  id: string;
  author: string;
  caption: string;
  imageUri: string;
  timeAgo: string;
}

export interface Album {
  id: string;
  title: string;
  date: string;
  photos: string[];
}

export interface VaultDoc {
  id: string;
  title: string;
  type: 'PDF' | 'QR Pass';
  meta: string;
  qrValue?: string;
  uri?: string;
}

export interface CommunityRoute {
  id: string;
  title: string;
  author: string;
  stopsCount: number;
  duration: string;
  cover: string;
  saved: boolean;
}

interface VoyuraContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
  tripTitle: string;
  days: DayPlan[];
  toggleStopDone: (dayNumber: number, stopId: string) => void;
  addStopToDay: (dayNumber: number, stop: Omit<Stop, 'id'>) => void;
  deleteStopFromDay: (dayNumber: number, stopId: string) => void;
  stories: Story[];
  addStory: (imageUri: string, caption: string) => void;
  albums: Album[];
  vaultDocs: VaultDoc[];
  addVaultDoc: (doc: Omit<VaultDoc, 'id'>) => void;
  communityRoutes: CommunityRoute[];
  toggleSaveRoute: (routeId: string) => void;
}

const INITIAL_DAYS: DayPlan[] = [
  {
    day: 1,
    label: 'Day 1',
    stops: [
      { id: 's1', time: '09:30', title: 'Brandenburg Hauptbahnhof', note: 'Arrival • RE1 Regional Express', done: true },
      { id: 's2', time: '11:00', title: 'Altstadt Walk & Coffee', note: 'Kaffeerösterei near Neustadt', done: false },
      { id: 's3', time: '15:00', title: 'Cathedral Island', note: 'Historic island stroll', done: false },
    ],
  },
  {
    day: 2,
    label: 'Day 2',
    stops: [
      { id: 's4', time: '10:00', title: 'St. Catherine’s Church', note: 'Gothic architecture tour', done: false },
      { id: 's5', time: '14:15', title: 'Peace Tower on Marienberg', note: 'Sunset viewpoint & photos', done: false },
      { id: 's6', time: '17:30', title: 'Havel Riverside Dinner', note: 'Local detour • Reserved', done: false },
    ],
  },
  {
    day: 3,
    label: 'Day 3',
    stops: [
      { id: 's7', time: '10:30', title: 'Slawendorf Brandenburg', note: 'Open-air village by the water', done: false },
      { id: 's8', time: '16:00', title: 'Return Train to Berlin', note: 'RE1 back to Potsdam / Berlin', done: false },
    ],
  },
];

const INITIAL_STORIES: Story[] = [
  {
    id: 'st1',
    author: 'You',
    caption: 'Golden hour at Marienberg',
    imageUri: 'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=700&q=80',
    timeAgo: '2h ago',
  },
  {
    id: 'st2',
    author: 'Ananya',
    caption: 'Best bakery in Altstadt',
    imageUri: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80',
    timeAgo: '4h ago',
  },
  {
    id: 'st3',
    author: 'Chasish',
    caption: 'Evening by the Havel',
    imageUri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80',
    timeAgo: '6h ago',
  },
];

const INITIAL_ALBUMS: Album[] = [
  {
    id: 'a1',
    title: 'Brandenburg',
    date: 'DEC 2026',
    photos: [
      'https://images.unsplash.com/photo-1599946347371-68eb71b16afc?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
    ],
  },
  {
    id: 'a2',
    title: 'Amalfi Escape',
    date: 'MAY 2026',
    photos: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    ],
  },
];

const INITIAL_DOCS: VaultDoc[] = [
  {
    id: 'd1',
    title: 'RE1 Regional Express Pass',
    type: 'QR Pass',
    meta: 'Valid today • Brandenburg ↔ Berlin',
    qrValue: 'VOYURA-RE1-BRB-2026-88412',
  },
  {
    id: 'd2',
    title: 'Marienberg Tower Entry',
    type: 'QR Pass',
    meta: '2 Adults • 14:15 Slot',
    qrValue: 'VOYURA-MARIENBERG-PASS-1415',
  },
  {
    id: 'd3',
    title: 'Hotel Booking Confirmation.pdf',
    type: 'PDF',
    meta: 'Offline cached • 240 KB',
  },
];

const INITIAL_ROUTES: CommunityRoute[] = [
  {
    id: 'r1',
    title: 'Hidden Havel Sunset Loop',
    author: '@maya_wanders',
    stopsCount: 5,
    duration: '3h walk',
    cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=700&q=80',
    saved: false,
  },
  {
    id: 'r2',
    title: 'Old Town Café Crawl',
    author: '@lukas.b',
    stopsCount: 4,
    duration: '2.5h',
    cover: 'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=700&q=80',
    saved: true,
  },
];

const VoyuraContext = createContext<VoyuraContextType | null>(null);

export const VoyuraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>('light');
  const [days, setDays] = useState<DayPlan[]>(INITIAL_DAYS);
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [albums, setAlbums] = useState<Album[]>(INITIAL_ALBUMS);
  const [vaultDocs, setVaultDocs] = useState<VaultDoc[]>(INITIAL_DOCS);
  const [communityRoutes, setCommunityRoutes] = useState<CommunityRoute[]>(INITIAL_ROUTES);

  const toggleTheme = () => setMode((prev) => (prev === 'light' ? 'dark' : 'light'));

  const toggleStopDone = (dayNumber: number, stopId: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.day !== dayNumber
          ? d
          : { ...d, stops: d.stops.map((s) => (s.id === stopId ? { ...s, done: !s.done } : s)) }
      )
    );
  };

  const addStopToDay = (dayNumber: number, stop: Omit<Stop, 'id'>) => {
    const newStop: Stop = { ...stop, id: `stop-${Date.now()}`, done: false };
    setDays((prev) =>
      prev.map((d) => (d.day === dayNumber ? { ...d, stops: [...d.stops, newStop] } : d))
    );
  };

  const deleteStopFromDay = (dayNumber: number, stopId: string) => {
    setDays((prev) =>
      prev.map((d) =>
        d.day === dayNumber ? { ...d, stops: d.stops.filter((s) => s.id !== stopId) } : d
      )
    );
  };

  const addStory = (imageUri: string, caption: string) => {
    const newStory: Story = {
      id: `st-${Date.now()}`,
      author: 'You',
      caption: caption || 'New Voyura moment',
      imageUri,
      timeAgo: 'Just now',
    };
    setStories((prev) => [newStory, ...prev]);
    setAlbums((prev) =>
      prev.map((a, idx) => (idx === 0 ? { ...a, photos: [imageUri, ...a.photos] } : a))
    );
  };

  const addVaultDoc = (doc: Omit<VaultDoc, 'id'>) => {
    setVaultDocs((prev) => [{ ...doc, id: `doc-${Date.now()}` }, ...prev]);
  };

  const toggleSaveRoute = (routeId: string) => {
    setCommunityRoutes((prev) =>
      prev.map((r) => (r.id === routeId ? { ...r, saved: !r.saved } : r))
    );
  };

  return (
    <VoyuraContext.Provider
      value={{
        mode,
        toggleTheme,
        tripTitle: 'Brandenburg',
        days,
        toggleStopDone,
        addStopToDay,
        deleteStopFromDay,
        stories,
        addStory,
        albums,
        vaultDocs,
        addVaultDoc,
        communityRoutes,
        toggleSaveRoute,
      }}
    >
      {children}
    </VoyuraContext.Provider>
  );
};

export const useVoyura = () => {
  const ctx = useContext(VoyuraContext);
  if (!ctx) throw new Error('useVoyura must be used inside VoyuraProvider');
  return ctx;
};
