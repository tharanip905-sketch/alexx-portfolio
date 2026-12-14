import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { motion } from 'framer-motion';
import { Film, Pause, Play, Upload, Volume2, VolumeX } from 'lucide-react';

// Automatically bundles any .mp4 placed in src/assets/, otherwise allows selecting local 1000147588.mp4 cleanly with zero 404 console errors.
const bundledVideos = import.meta.glob('../assets/*.{mp4,webm,mov}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const defaultVideoUrl = Object.values(bundledVideos)[0] ?? null;

export function VideoIntroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [videoSrc, setVideoSrc] = useState<string | null>(defaultVideoUrl);
  const [fileName, setFileName] = useState<string>(defaultVideoUrl ? 'Introduction Video' : '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    return () => {
      if (videoSrc && videoSrc.startsWith('blob:')) {
        URL.revokeObjectURL(videoSrc);
      }
    };
  }, [videoSrc]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (videoSrc && videoSrc.startsWith('blob:')) {
      URL.revokeObjectURL(videoSrc);
    }
    const objectUrl = URL.createObjectURL(file);
    setVideoSrc(objectUrl);
    setFileName(file.name);
    setIsPlaying(false);
    setTimeout(() => {
      const el = videoRef.current;
      if (el) {
        el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    }, 80);
  };

  const togglePlay = () => {
    if (!videoSrc) {
      fileInputRef.current?.click();
      return;
    }
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  return (
    <section
      id="video-intro"
      className="relative py-20 md:py-24 bg-[#020609] border-t border-[#00A8FF]/15"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#9CFF00]">
            Feature Trailer
          </p>
          <h2 className="mt-1 font-display text-3xl sm:text-5xl tracking-[0.05em] text-white">
            VIDEO INTRODUCTION
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-xl border border-[#00DFFF]/50 bg-[#061521] shadow-[0_24px_80px_rgba(0,168,255,0.22)] alexflix-glow-border"
        >
          <div className="relative aspect-video w-full bg-[#020609] overflow-hidden">
            {videoSrc ? (
              <video
                ref={videoRef}
                src={videoSrc}
                poster="/images/alex-profile.jpg"
                playsInline
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                className="h-full w-full object-contain bg-[#020609]"
              />
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <img
                  src="/images/alex-profile.jpg"
                  alt="Alex Arputhanathan R - Video Introduction Thumbnail"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-25 blur-sm scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020609] via-[#061521]/75 to-[#020609]/65" />

                <div className="relative z-10 flex flex-col items-center max-w-md">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label="Load and play introduction video"
                    className="group relative mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] text-[#020609] shadow-[0_0_40px_rgba(156,255,0,0.55)] transition-transform hover:scale-105 cursor-pointer"
                  >
                    <span className="pointer-events-none absolute -inset-2 rounded-full border border-[#9CFF00]/55 animate-ping opacity-40" />
                    <Play className="h-8 w-8 fill-current ml-1" />
                  </button>

                  <p className="font-display text-2xl tracking-wider text-white">
                    ALEXFLIX · VIDEO INTRODUCTION
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#A5B7C5] leading-relaxed">
                    The saved <code className="font-mono text-[#00DFFF]">.html</code> upload did not embed{' '}
                    <code className="font-mono text-[#9CFF00]">1000147588.mp4</code>. Select your{' '}
                    <code className="font-mono text-[#00DFFF]">.mp4</code> file below to play it cleanly inside ALEXFLIX.
                  </p>

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-5 inline-flex items-center gap-2 rounded border border-[#9CFF00]/65 bg-[#061521]/90 px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#9CFF00] hover:bg-[#9CFF00] hover:text-[#020609] transition-colors cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    Load 1000147588.mp4
                  </button>
                </div>
              </div>
            )}

            {videoSrc && !isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play introduction video"
                className="absolute inset-0 z-10 flex items-center justify-center bg-[#020609]/40 transition-opacity hover:bg-[#020609]/20 cursor-pointer"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#00A8FF] via-[#00DFFF] to-[#9CFF00] text-[#020609] shadow-[0_0_40px_rgba(156,255,0,0.65)] transition-transform hover:scale-105">
                  <Play className="h-8 w-8 fill-current ml-1" />
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#00A8FF]/30 bg-[#061521] px-5 py-3">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#A5B7C5]">
              <Film className="h-4 w-4 text-[#9CFF00]" />
              <span>{fileName || '1000147588.mp4 · Ready for playback'}</span>
            </div>

            <div className="flex items-center gap-2.5">
              {videoSrc && (
                <>
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="inline-flex items-center gap-1.5 rounded border border-[#00A8FF]/50 bg-[#020609] px-3 py-1.5 font-mono text-[11px] text-white hover:border-[#9CFF00] hover:text-[#9CFF00] cursor-pointer"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="inline-flex items-center justify-center rounded border border-[#00A8FF]/50 bg-[#020609] p-1.5 text-[#A5B7C5] hover:border-[#9CFF00] hover:text-white cursor-pointer"
                  >
                    {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded bg-gradient-to-r from-[#00A8FF] to-[#9CFF00] px-3 py-1.5 font-mono text-[11px] font-bold text-[#020609] shadow-[0_0_14px_rgba(0,168,255,0.45)] hover:opacity-95 transition-opacity cursor-pointer"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>{videoSrc ? 'Change Video' : 'Select MP4'}</span>
              </button>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/*"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  );
}
