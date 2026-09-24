import React from 'react';
import {
  X,
  Layers,
  CheckCircle2,
  Clock,
  FlaskConical,
  ShieldCheck,
  Cpu,
  Sparkles,
  ArrowRight,
  Binary,
  GitBranch
} from 'lucide-react';
import { useForensic } from '../../context/ForensicContext';
import { sound } from '../../utils/sound';

export const FeatureMaturityModal: React.FC = () => {
  const {
    isFeatureMaturityModalOpen,
    setIsFeatureMaturityModalOpen,
    setActiveTab
  } = useForensic();

  if (!isFeatureMaturityModalOpen) return null;

  const handleClose = () => {
    sound.playClick(0.9);
    setIsFeatureMaturityModalOpen(false);
  };

  const maturityTiers = [
    {
      tier: 'demonstrated',
      badge: 'CORE ENGINE (LIVE & VERIFIED)',
      badgeColor: 'bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]',
      icon: CheckCircle2,
      iconColor: 'text-[#16A34A]',
      title: 'Universal Brand Extraction & Lossless Video Remux',
      summary: 'Automated DVR brand detection, dual-signature video carving, 32-camera splitting, and 100% lossless MP4 conversion.',
      details: [
        'Automatic brand signature detection for Dahua, Hikvision, CP Plus, Honeywell, and Uniview systems.',
        'Dual-Signature verification: checks both chunk start and end to avoid corrupted false positives.',
        'Lossless video conversion (-c:v copy) converting raw video into standard MP4 with zero quality loss and no re-encoding.',
        'Adaptive timing engine dynamically calculates time gaps based on disk speed and recorded frame rates.',
        'Tamper-proof cryptographic SHA-256 hash chaining (H_n) creating an unbroken audit trail for court.'
      ]
    },
    {
      tier: 'demonstrated_ml',
      badge: 'AI INTELLIGENCE LAYER',
      badgeColor: 'bg-[#EDE9FE] text-[#7C3AED] border-[#DDD6FE]',
      icon: Cpu,
      iconColor: 'text-[#7C3AED]',
      title: 'Machine Learning Metadata & Timestamp Reconstruction',
      summary: 'Rebuilds corrupted recording timestamps and camera channel IDs with clear confidence percentages.',
      details: [
        'Tabular AI (XGBoost) predicts camera channel numbers, recording modes, and layouts from remaining byte patterns.',
        'Sequence AI (BiLSTM) learns video frame flow to accurately calculate corrupted timestamps across missing gaps.',
        '100% offline edge AI execution (ONNX Runtime) requiring zero cloud connectivity or external GPUs.',
        'Courtroom-ready transparency: every prediction provides an exact confidence score (e.g. 96.8% timestamp certainty).'
      ]
    },
    {
      tier: 'planned',
      badge: 'ENTERPRISE EXTENSIONS',
      badgeColor: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
      icon: Clock,
      iconColor: 'text-[#D97706]',
      title: 'Multi-Drive Ingestion & High-Speed Worker Clustering',
      summary: 'Parallel background processing designed for multi-terabyte enterprise server setups.',
      details: [
        'Distributed background workers to ingest and carve multiple high-capacity DVR drives simultaneously.',
        'Automated pattern detection on obscure and custom vendor firmware formats.',
        'Expanded automated vehicle license plate recognition across nationwide databases.'
      ]
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 select-none">
      <div className="bg-white w-full max-w-2xl rounded-xl border border-[#CBD5E1] shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="h-12 border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0071E3]" />
            <div className="flex items-center gap-2">
              <h3 className="text-xs font-bold text-[#0F172A] font-mono uppercase tracking-wider">
                Forensic Architecture & Feature Maturity Matrix
              </h3>
              <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0]">
                E2E Pipeline
              </span>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-1 rounded hover:bg-[#E2E8F0] text-[#64748B] hover:text-[#0F172A] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Architecture Banner */}
          <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
              <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>Universal DVR Carving Core + Machine Learning Layer</span>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Designed specifically for damaged, overwritten, or legacy surveillance DVRs: <strong>Universal Carving</strong> (Dual-signature validation, lossless remuxing, unbroken SHA-256 chain) + <strong>AI Recovery</strong> (Timestamp & channel inference) + <strong>Forensic Workflow</strong> (Section 63(4) BSA compliance, 100% offline air-gap).
            </p>
          </div>

          {/* Maturity Tiers */}
          <div className="space-y-3">
            {maturityTiers.map((t, idx) => {
              const Icon = t.icon;

              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs space-y-2.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${t.iconColor} shrink-0`} />
                      <h4 className="text-xs font-bold text-[#0F172A] font-mono">
                        {t.title}
                      </h4>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${t.badgeColor} shrink-0 self-start sm:self-auto`}>
                      {t.badge}
                    </span>
                  </div>

                  <p className="text-xs text-[#334155] font-medium leading-normal">
                    {t.summary}
                  </p>

                  <ul className="space-y-1 pt-1 border-t border-[#F1F5F9]">
                    {t.details.map((d, dIdx) => (
                      <li key={dIdx} className="text-[11px] text-[#64748B] flex items-start gap-1.5 leading-relaxed">
                        <span className="text-[#94A3B8] font-mono mt-0.5">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="h-12 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 flex items-center justify-between shrink-0">
          <div className="text-[11px] font-mono text-[#64748B] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Statutory BSA Section 63(4) Standard</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                handleClose();
                setActiveTab('recovery');
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#0071E3] hover:bg-[#0066CC] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
            >
              <span>Inspect Carving & ML Screen</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
