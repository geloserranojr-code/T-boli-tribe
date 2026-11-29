import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { HistoryAndGovernance } from './components/HistoryAndGovernance';
import { EconomyAndCulture } from './components/EconomyAndCulture';
import { ReligionAndIssues } from './components/ReligionAndIssues';
import {
  GlossaryDrawer,
  MonographFooter,
  PlateLightboxModal,
  PlatesGallery,
} from './components/PlatesGalleryAndOverlays';
import type { PlateAsset } from './data/tboliMonograph';

export default function App() {
  const [inspectedPlate, setInspectedPlate] = useState<PlateAsset | null>(null);
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF7] text-[#18181B]">
      <TopBar onOpenGlossary={() => setGlossaryOpen(true)} />

      <main className="flex-1">
        <HeroSection onInspectPlate={setInspectedPlate} />
        <HistoryAndGovernance onInspectPlate={setInspectedPlate} />
        <EconomyAndCulture onInspectPlate={setInspectedPlate} />
        <ReligionAndIssues />
        <PlatesGallery onInspectPlate={setInspectedPlate} />
      </main>

      <MonographFooter />

      <PlateLightboxModal
        plate={inspectedPlate}
        onClose={() => setInspectedPlate(null)}
        onSelectPlate={setInspectedPlate}
      />

      <GlossaryDrawer
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
      />
    </div>
  );
}
