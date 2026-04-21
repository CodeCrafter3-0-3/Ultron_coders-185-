import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ScannerInput } from './components/ScannerInput';
import { ThreatResult } from './components/ThreatResult';
import { ThreatBreakdown } from './components/ThreatBreakdown';
import { AIExplanation } from './components/AIExplanation';
import { ActionItems } from './components/ActionItems';
import { StaySafeTips } from './components/StaySafeTips';
import { ScanHistory } from './components/ScanHistory';
import { Footer } from './components/Footer';

export default function App() {
  const [url, setUrl] = useState('http://secure-update-account.com/verify-now');
  const [scanned, setScanned] = useState(true);

  const handleScan = () => {
    setScanned(true);
  };

  return (
    <div className="min-h-screen bg-[#0a0b14] text-white flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 px-8 py-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">
                Scan Any Link for <span className="text-purple-400">Threats</span>
              </h1>
              <p className="text-gray-400">
                Detect phishing, malware and suspicious links in real-time
              </p>
            </div>

            <ScannerInput url={url} setUrl={setUrl} onScan={handleScan} />

            {scanned && (
              <>
                <ThreatResult />
                <ThreatBreakdown />
                <AIExplanation />
                <ActionItems />
              </>
            )}
          </div>
        </main>
        <Footer />
      </div>
      <div className="w-80 bg-[#0d0e1b] border-l border-gray-800 px-4 py-6 space-y-6">
        <StaySafeTips />
        <ScanHistory />
      </div>
    </div>
  );
}