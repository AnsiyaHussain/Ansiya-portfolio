import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import './PortraitAudio.css'

const AUDIO_SRC = `${import.meta.env.BASE_URL}audio/intro.wav`

export function PortraitAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC)
    audio.preload = 'metadata'
    audioRef.current = audio

    const onPlay = () => {
      setIsPlaying(true)
      setHasError(false)
    }
    const onPause = () => setIsPlaying(false)
    const onEnded = () => {
      audio.currentTime = 0
      setIsPlaying(false)
    }
    const onError = () => {
      setIsPlaying(false)
      setHasError(true)
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)

    return () => {
      audio.pause()
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  const toggleAudio = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      return
    }

    try {
      setHasError(false)
      if (audio.ended) audio.currentTime = 0
      await audio.play()
    } catch {
      setIsPlaying(false)
      setHasError(true)
    }
  }

  const label = hasError
    ? 'Audio introduction unavailable'
    : isPlaying
      ? 'Pause my voice introduction'
      : 'Listen to my introduction'

  return (
    <div className={`pa-overlay ${isPlaying ? 'is-playing' : ''}`}>
      {/* Subtle sound pulse rings around the portrait strictly while playing */}
      <div className="pa-sound-aura" aria-hidden="true">
        <span className="pa-aura-ring pa-aura-ring-1" />
        <span className="pa-aura-ring pa-aura-ring-2" />
      </div>

      {/* Clickable transparent hit area covering the portrait */}
      <button
        type="button"
        className="pa-portrait-hit"
        onClick={toggleAudio}
        aria-label={label}
        aria-pressed={isPlaying}
        title={label}
      />

      {/* Small circular terracotta play/pause control at the bottom-right corner */}
      <div className="pa-control-wrap">
        {isPlaying && (
          <div className="pa-eq" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
        <button
          type="button"
          className="pa-btn"
          onClick={toggleAudio}
          aria-label={label}
          aria-pressed={isPlaying}
          title={hasError ? label : undefined}
        >
          {isPlaying ? (
            <Pause size={15} fill="currentColor" aria-hidden="true" />
          ) : (
            <Play size={15} fill="currentColor" className="pa-play-icon" aria-hidden="true" />
          )}
          <span className="pa-tooltip" role="tooltip">
            {isPlaying ? 'Pause introduction' : hasError ? 'Audio unavailable' : 'Listen to my introduction'}
          </span>
        </button>
      </div>
    </div>
  )
}
