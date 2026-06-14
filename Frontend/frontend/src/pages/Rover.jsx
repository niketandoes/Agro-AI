import { useState } from 'react';
import Rover3DModel from '../components/Rover3DModel';
import { FiBattery, FiWifi, FiActivity, FiMapPin, FiClock, FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import translations from '../locales';

export default function Rover({ t = translations.en }) {
  // Simulated state for demonstration
  const [batteryLevel, setBatteryLevel] = useState(15); // Default to low battery to show effect
  const [defectedParts, setDefectedParts] = useState(['motor']); // Default motor defect

  return (
    <div className="min-h-screen bg-[#030712] text-[#F9FAFB] relative overflow-x-hidden font-sans pb-16 pt-24">
      {/* Dynamic Overlays */}
      <div className="fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_top,rgba(34,197,94,0.06)_0%,transparent_60%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.03)_0%,transparent_70%)] pointer-events-none" />
      
      <main className="max-w-7xl mx-auto px-4 relative z-10 space-y-8">
        
        {/* Header */}
        <div className="w-full text-center mb-4">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F9FAFB]">
            AgroAI Rover Command
          </h1>
          <p className="text-[#9CA3AF] mt-3">Live telemetry and hardware diagnostics.</p>
        </div>

        {/* 3D Model Display */}
        <div className="w-full rounded-3xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl shadow-2xl overflow-hidden relative">
          
          {/* Diagnostic Controls (For Demonstration Purposes) */}
          <div className="absolute top-4 left-4 z-50 flex flex-col gap-2 bg-[#030712]/80 p-3 rounded-xl border border-white/10 backdrop-blur-md">
            <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Simulate Status</span>
            <button 
              onClick={() => {
                setBatteryLevel(prev => prev > 50 ? 15 : 100);
              }}
              className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-semibold hover:bg-white/10"
            >
              Toggle Battery ({batteryLevel}%)
            </button>
            <button 
              onClick={() => {
                setDefectedParts(prev => prev.length ? [] : ['motor']);
              }}
              className="px-3 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-semibold hover:bg-white/10"
            >
              Toggle Defect ({defectedParts.length ? 'Motor Fault' : 'Healthy'})
            </button>
          </div>

          <Rover3DModel 
            t={t} 
            hideHeader={true} 
            batteryLevel={batteryLevel} 
            defectedParts={defectedParts} 
          />
        </div>

        {/* Telemetry Report */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* System Status Panel */}
          <div className="md:col-span-8 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6">
            <div className="mb-6 flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Rover Telemetry</span>
                <h2 className="text-xl font-bold text-[#F9FAFB]">System Report</h2>
              </div>
              {defectedParts.length > 0 || batteryLevel < 20 ? (
                <div className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold flex items-center gap-2 animate-pulse">
                  <FiAlertTriangle /> Attention Required
                </div>
              ) : (
                <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-bold flex items-center gap-2">
                  <FiCheckCircle /> Optimal Operations
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider mb-2">Battery</span>
                <div className="flex items-end justify-between">
                  <span className={`text-2xl font-bold ${batteryLevel < 20 ? 'text-red-400' : 'text-[#F9FAFB]'}`}>{batteryLevel}%</span>
                  <FiBattery className={batteryLevel < 20 ? 'text-red-400' : 'text-green-400'} size={24} />
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider mb-2">Network</span>
                <div className="flex items-end justify-between">
                  <span className="text-xl font-bold text-[#F9FAFB]">RTK-GPS</span>
                  <FiWifi className="text-cyan-400" size={24} />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider mb-2">Location</span>
                <div className="flex items-end justify-between">
                  <span className="text-xl font-bold text-[#F9FAFB]">Zone C</span>
                  <FiMapPin className="text-emerald-400" size={24} />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
                <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider mb-2">Uptime</span>
                <div className="flex items-end justify-between">
                  <span className="text-xl font-bold text-[#F9FAFB]">14h 22m</span>
                  <FiClock className="text-slate-400" size={24} />
                </div>
              </div>
            </div>

            {/* Current Task */}
            <div className="mt-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-[#9CA3AF] uppercase font-mono tracking-wider block mb-1">Active Routine</span>
                <span className="text-[#F9FAFB] font-semibold flex items-center gap-2">
                  <FiActivity className="text-cyan-400 animate-pulse" /> Scanning soil structure & deploying moisture probes.
                </span>
              </div>
            </div>
          </div>

          {/* Diagnostics Panel */}
          <div className="md:col-span-4 rounded-2xl border border-white/[0.06] bg-[#111827]/40 backdrop-blur-xl p-6">
            <div className="mb-6 border-b border-white/5 pb-4">
              <span className="text-xs text-[#9CA3AF] uppercase font-mono tracking-wider">Hardware</span>
              <h2 className="text-xl font-bold text-[#F9FAFB]">Diagnostics</h2>
            </div>
            
            <div className="space-y-3">
              {batteryLevel < 20 && (
                <div className="p-3 rounded-lg border border-red-500/20 bg-red-500/10 flex items-start gap-3">
                  <FiAlertTriangle className="text-red-400 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-red-400">Low Power Mode</h4>
                    <p className="text-xs text-[#9CA3AF] mt-1">Rover is operating in power-saving mode. Returning to solar docking station recommended.</p>
                  </div>
                </div>
              )}
              
              {defectedParts.includes('motor') && (
                <div className="p-3 rounded-lg border border-yellow-500/20 bg-yellow-500/10 flex items-start gap-3">
                  <FiAlertTriangle className="text-yellow-400 mt-0.5 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-yellow-400">Drive Motor Stalls</h4>
                    <p className="text-xs text-[#9CA3AF] mt-1">Rear-left drive motor is experiencing intermittent high torque loads. Inspection required.</p>
                  </div>
                </div>
              )}

              {defectedParts.length === 0 && batteryLevel >= 20 && (
                <div className="p-4 rounded-lg border border-green-500/20 bg-green-500/5 text-center py-8">
                  <FiCheckCircle className="text-green-400 text-3xl mx-auto mb-2" />
                  <h4 className="text-sm font-bold text-[#F9FAFB]">All Systems Nominal</h4>
                  <p className="text-xs text-[#9CA3AF] mt-1">Hardware checks passed.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
