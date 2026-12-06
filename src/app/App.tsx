import { profileData } from '@/data/profileData';

export function App() {
  return (
    <div className="min-h-screen bg-[#030712] text-[#F8FAFC] flex items-center justify-center px-6">
      <div className="max-w-xl text-center space-y-4">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
          Setup Proyek Berhasil
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
          {profileData.shortName}
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          {profileData.fullName} — {profileData.roles.join(' & ')}
        </p>
      </div>
    </div>
  );
}

export default App;
