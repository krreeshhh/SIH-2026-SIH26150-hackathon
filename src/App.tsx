import React from 'react';
import { ForensicProvider, useForensic } from './context/ForensicContext';
import { Sidebar } from './components/layout/Sidebar';
import { StatusBar } from './components/layout/StatusBar';
import { OverviewScreen } from './components/screens/OverviewScreen';
import { DevicesScreen } from './components/screens/DevicesScreen';
import { AcquisitionScreen } from './components/screens/AcquisitionScreen';
import { RecoveryScreen } from './components/screens/RecoveryScreen';
import { VideoAnalysisScreen } from './components/screens/VideoAnalysisScreen';
import { CorrelationScreen } from './components/screens/CorrelationScreen';
import { EvidenceFusionScreen } from './components/screens/EvidenceFusionScreen';
import { EvidenceRegistryScreen } from './components/screens/EvidenceRegistryScreen';
import { ChainOfCustodyScreen } from './components/screens/ChainOfCustodyScreen';
import { ReportScreen } from './components/screens/ReportScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { HexViewerModal } from './components/modals/HexViewerModal';
import { ExportEvidenceModal } from './components/modals/ExportEvidenceModal';
import { GuidedTourModal } from './components/modals/GuidedTourModal';
import { FeatureMaturityModal } from './components/modals/FeatureMaturityModal';

const ForensicMainContent: React.FC = () => {
  const { activeTab } = useForensic();

  return (
    <main className="flex-1 overflow-hidden relative bg-[#F8FAFC]">
      {activeTab === 'overview' && <OverviewScreen />}
      {activeTab === 'devices' && <DevicesScreen />}
      {activeTab === 'acquisition' && <AcquisitionScreen />}
      {activeTab === 'recovery' && <RecoveryScreen />}
      {activeTab === 'video' && <VideoAnalysisScreen />}
      {activeTab === 'correlation' && <CorrelationScreen />}
      {activeTab === 'fusion' && <EvidenceFusionScreen />}
      {activeTab === 'evidence' && <EvidenceRegistryScreen />}
      {activeTab === 'custody' && <ChainOfCustodyScreen />}
      {activeTab === 'reports' && <ReportScreen />}
      {activeTab === 'settings' && <SettingsScreen />}
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <ForensicProvider>
      <div className="w-screen h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-hidden select-none">
        <div className="flex-1 flex overflow-hidden">
          <Sidebar />
          <ForensicMainContent />
        </div>
        <StatusBar />

        {/* Global Forensic Modals */}
        <HexViewerModal />
        <ExportEvidenceModal />
        <GuidedTourModal />
        <FeatureMaturityModal />
      </div>
    </ForensicProvider>
  );
};

export default App;
