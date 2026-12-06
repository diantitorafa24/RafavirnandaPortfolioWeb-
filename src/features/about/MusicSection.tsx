import { Disc3, ExternalLink } from 'lucide-react';
import { profileData } from '@/data/profileData';

/**
 * Split card showcasing the owner's Spotify playlist (lazy-loaded when configured).
 */
export function MusicSection() {
  const hasEmbed = Boolean(profileData.spotifyEmbedUrl);

  return (
    <div className="bg-[#0B1120]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      <div className="lg:col-span-5 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-blue-400">
          <Disc3 className="w-4 h-4" />
          <span>Daily Rotation</span>
        </div>
        <h3 className="font-display text-2xl font-bold text-slate-100">
          A little music. A lot of ideas.
        </h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          Playlist yang biasa menemani saat menulis kode, debugging, dan merapikan topologi
          jaringan.
        </p>
        {hasEmbed && (
          <a
            href={profileData.spotifyEmbedUrl.replace('/embed/', '/')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Buka di Spotify</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>

      <div className="lg:col-span-7">
        {hasEmbed ? (
          <iframe
            title="Spotify Playlist"
            src={profileData.spotifyEmbedUrl}
            width="100%"
            height="152"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            className="rounded-xl border border-white/10"
          />
        ) : (
          <div className="rounded-xl border border-dashed border-white/15 bg-slate-950/60 p-6 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-200">Spotify Embed Belum Diatur</p>
              <p className="text-xs text-slate-400">
                Tambahkan link embed playlist Spotify Anda pada{' '}
                <code className="font-mono text-blue-300">spotifyEmbedUrl</code> di{' '}
                <code className="font-mono text-slate-300">src/data/profileData.ts</code>.
              </p>
            </div>
            <Disc3 className="w-8 h-8 text-slate-600 shrink-0" />
          </div>
        )}
      </div>
    </div>
  );
}
