import { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { PhotographyStudio } from './components/PhotographyStudio';

export function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
      {!isLoaded ? (
        <LoadingScreen onComplete={() => setIsLoaded(true)} />
      ) : (
        <PhotographyStudio />
      )}
    </>
  );
}

export default App;
