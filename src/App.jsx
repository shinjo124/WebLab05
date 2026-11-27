import { useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, ChevronDown, Clapperboard, Grid2X2, Play, Pause, Volume2, VolumeX, Film, Mouse, Layers } from 'lucide-react';
import { AppProvider, useAppDispatch, useAppState } from './context/AppProvider.jsx';
import EvidenceGrid from './components/EvidenceGrid.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import './App.css';

// Demo media only; replace with verified gameplay URLs when evidence clips are supplied.
const demoVideo = '/demo-flower.mp4';

function Reel({ clip, index, total }) {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [saved, setSaved] = useState(false);
  const [failed, setFailed] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);

  useEffect(() => {
    const element = video.current;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        element.play().then(() => { if (!visible) element.pause(); }).catch(() => {
          element.muted = true;
          setMuted(true);
          setPlaybackBlocked(true);
        });
      } else element.pause();
    }, { threshold: 0.75 });
    observer.observe(element);
    return () => { visible = false; observer.disconnect(); element.pause(); };
  }, []);

  function togglePlayback() {
    if (playing) video.current.pause();
    else video.current.play().then(() => setPlaybackBlocked(false)).catch(() => setPlaybackBlocked(true));
  }

  return (
    <article className="reel" aria-label={clip.title}>
      <video ref={video} src={demoVideo} muted={muted} loop playsInline preload="none" aria-label={`Video for ${clip.title}`} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      <div className="reel-shade" />
      <div className="reel-top"><span className="demo-label"><Film size={14} /> Demo footage</span><span className="clip-position">{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span></div>
      {failed ? <div className="media-message" role="status"><Film size={32} /><p>Preview unavailable</p><span>Check your connection, then reload.</span></div> : <button className={`play-overlay ${playing ? 'is-playing' : ''}`} type="button" aria-label={playing ? 'Pause video' : 'Play video'} aria-pressed={playing} onClick={togglePlayback}>{playing ? <Pause size={28} fill="currentColor" /> : <Play size={32} fill="currentColor" />}</button>}
      {playbackBlocked && !failed && <span className="playback-hint" role="status">Tap play to start</span>}
      <div className="reel-actions">
        <button type="button" aria-label={muted ? 'Unmute video' : 'Mute video'} aria-pressed={!muted} onClick={() => setMuted(!muted)}>{muted ? <VolumeX /> : <Volume2 />}<span>{muted ? 'Sound off' : 'Sound on'}</span></button>
        <button className={saved ? 'is-saved' : ''} type="button" aria-label={saved ? 'Unsave clip' : 'Save clip'} aria-pressed={saved} onClick={() => setSaved(!saved)}><Bookmark fill={saved ? 'currentColor' : 'none'} /><span>{saved ? 'Saved' : 'Save'}</span></button>
      </div>
      <div className="reel-caption">
        <div className="creator"><span className="avatar">{clip.tag.slice(0, 1)}</span><strong>@{clip.tag.toLowerCase()}</strong><span className="player-label">Player</span></div>
        <h2>{clip.title}</h2>
        <p>Illustrative record · gameplay video coming soon</p>
        <span className="reel-tag">#evidence <span>#{clip.tag.toLowerCase()}</span></span>
      </div>
      <div className="reel-footer"><Clapperboard size={14} /><span>Lab 5 · Sample clip</span><ChevronDown size={16} /></div>
    </article>
  );
}

function ReelsPage() {
  const { evidenceList, filterTag, theme } = useAppState();
  const dispatch = useAppDispatch();
  const [view, setView] = useState('reels');
  const clips = useMemo(() => evidenceList.filter((clip) => !filterTag || clip.tag === filterTag), [evidenceList, filterTag]);
  const players = useMemo(() => [...new Set(evidenceList.map((clip) => clip.tag))], [evidenceList]);

  return (
    <div className="reels-app">
      <aside className="sidebar">
        <a className="brand" href="#main"><span className="brand-mark"><Clapperboard size={23} /></span>lab5<span className="brand-period">.</span></a>
        <nav className="primary-nav" aria-label="Main navigation">
          <button type="button" className={view === 'reels' ? 'active' : ''} aria-pressed={view === 'reels'} onClick={() => setView('reels')}><Clapperboard />Reels</button>
          <button type="button" className={view === 'library' ? 'active' : ''} aria-pressed={view === 'library'} onClick={() => setView('library')}><Grid2X2 />Evidence library</button>
        </nav>
        <div className="sidebar-note"><Layers size={19} /><p>Every clip.<br />A closer look.</p><span>Your evidence, one reel at a time.</span></div>
        <div className="sidebar-bottom"><span>Lab 5 / Evidence project</span><ThemeToggle theme={theme} /></div>
      </aside>
      <main id="main" className={view === 'reels' ? 'reels-main' : 'library-main'}>
        <header className="feed-header"><h1>{view === 'reels' ? 'Reels' : 'Evidence library'}</h1><span>{evidenceList.length} sample clips</span></header>
        {view === 'reels' ? <>
          <nav className="feed-tabs" aria-label="Filter reels by player">{['', ...players].map((player) => <button key={player} type="button" aria-pressed={filterTag === player} className={filterTag === player ? 'selected' : ''} onClick={() => dispatch({ type: 'SET_FILTER_TAG', payload: player })}>{player || 'All clips'}</button>)}</nav>
          <div className="feed-layout">
            <section key={filterTag} className="reel-feed" aria-label="Video reels" tabIndex={0}>{clips.length ? clips.map((clip, index) => <Reel key={clip._id} clip={clip} index={index} total={clips.length} />) : <p className="empty-feed" role="status">No clips for this player. Choose All clips.</p>}</section>
            <aside className="feed-guide"><span className="guide-line" /><Mouse size={21} /><p>Keep scrolling.<br /><strong>There’s more to see.</strong></p><span>One clip at a time.<br />Scroll or swipe to explore.</span><div className="demo-note"><Film size={17} /><p>This is a preview</p><span>Sample records and demo video. Original gameplay and telemetry haven’t been connected yet.</span></div></aside>
          </div>
        </> : <EvidenceGrid />}
      </main>
    </div>
  );
}

export default function App() {
  return <AppProvider><ReelsPage /></AppProvider>;
}
