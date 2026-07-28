import { useState } from 'react';
import { ParticleBackground } from './components/ParticleBackground';
import { HeroSection } from './sections/HeroSection';
import { ScratchCardSection } from './sections/ScratchCardSection';
import { FortuneWheelSection } from './sections/FortuneWheelSection';
import { FriendshipMeterSection } from './sections/FriendshipMeterSection';
import { CuteNotesSection } from './sections/CuteNotesSection';
import { MemoryJarSection } from './sections/MemoryJarSection';
import { MiniGameSection } from './sections/MiniGameSection';
import { SecretLettersSection } from './sections/SecretLettersSection';
import { PhotoFrameSection } from './sections/PhotoFrameSection';
import { EndingSection } from './sections/EndingSection';

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="relative w-full overflow-x-hidden font-sans text-gray-800 selection:bg-pink-300">
      <ParticleBackground />
      
      {!started ? (
        <HeroSection onNext={() => setStarted(true)} />
      ) : (
        <div className="relative z-10 w-full flex flex-col gap-12 md:gap-24">
          <ScratchCardSection />
          <FortuneWheelSection />
          <FriendshipMeterSection />
          <CuteNotesSection />
          <MemoryJarSection />
          <MiniGameSection />
          <SecretLettersSection />
          <PhotoFrameSection />
          <EndingSection />
        </div>
      )}
    </div>
  );
}

export default App;
