import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

export const AmbientAudio: React.FC = () => {
  const { audioEnabled } = useTheme()
  const audioCtxRef = useRef<AudioContext | null>(null)
  
  // Oscillator references
  const osc1Ref = useRef<OscillatorNode | null>(null)
  const osc2Ref = useRef<OscillatorNode | null>(null)
  const filterRef = useRef<BiquadFilterNode | null>(null)
  const lfoRef = useRef<OscillatorNode | null>(null)
  const gainRef = useRef<GainNode | null>(null)

  useEffect(() => {
    if (audioEnabled) {
      // Start synthesising ambient pad
      try {
        // Create context
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext
        const ctx = new AudioContextClass()
        audioCtxRef.current = ctx

        // Main gain with slow envelope
        const mainGain = ctx.createGain()
        mainGain.gain.setValueAtTime(0, ctx.currentTime)
        // Ramp up sound volume slowly to avoid clicks
        mainGain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 2.0)
        mainGain.connect(ctx.destination)
        gainRef.current = mainGain

        // Resonant lowpass filter
        const filter = ctx.createBiquadFilter()
        filter.type = 'lowpass'
        filter.Q.value = 4.0
        filter.frequency.setValueAtTime(350, ctx.currentTime)
        filter.connect(mainGain)
        filterRef.current = filter

        // Oscillator 1 - Root Note (A2 = 110Hz)
        const osc1 = ctx.createOscillator()
        osc1.type = 'sawtooth'
        osc1.frequency.value = 110.0
        osc1.detune.value = -8 // slight detune
        osc1.connect(filter)
        osc1.start()
        osc1Ref.current = osc1

        // Oscillator 2 - Fifth (E3 = 164.81Hz)
        const osc2 = ctx.createOscillator()
        osc2.type = 'triangle'
        osc2.frequency.value = 164.81
        osc2.detune.value = 8 // opposite detune
        osc2.connect(filter)
        osc2.start()
        osc2Ref.current = osc2

        // LFO to modulate filter cutoff (slow swell)
        const lfo = ctx.createOscillator()
        lfo.type = 'sine'
        lfo.frequency.value = 0.15 // 0.15 Hz - very slow pulse
        
        const lfoGain = ctx.createGain()
        lfoGain.gain.value = 150 // sweep range 200Hz - 500Hz
        
        lfo.connect(lfoGain)
        lfoGain.connect(filter.frequency)
        lfo.start()
        
        lfoRef.current = lfo
      } catch (err) {
        console.warn('Web Audio API not supported or blocked by browser policies', err)
      }
    } else {
      // Stop and clean up audio context
      const cleanupAudio = async () => {
        const ctx = audioCtxRef.current
        const gain = gainRef.current

        if (ctx && gain) {
          try {
            // Ramp down gain smoothly before closing
            gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime)
            gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5)
            
            setTimeout(() => {
              // Stop oscs
              if (osc1Ref.current) osc1Ref.current.stop()
              if (osc2Ref.current) osc2Ref.current.stop()
              if (lfoRef.current) lfoRef.current.stop()
              
              if (ctx.state !== 'closed') {
                ctx.close()
              }
              
              audioCtxRef.current = null
              osc1Ref.current = null
              osc2Ref.current = null
              filterRef.current = null
              lfoRef.current = null
              gainRef.current = null
            }, 600)
          } catch (e) {
            console.error('Failed to clean up Web Audio Context', e)
          }
        }
      }
      cleanupAudio()
    }

    return () => {
      // Clean up on component unmount
      if (audioCtxRef.current) {
        try {
          if (osc1Ref.current) osc1Ref.current.stop()
          if (osc2Ref.current) osc2Ref.current.stop()
          if (lfoRef.current) lfoRef.current.stop()
          if (audioCtxRef.current.state !== 'closed') {
            audioCtxRef.current.close()
          }
        } catch (e) {
          // ignore
        }
      }
    }
  }, [audioEnabled])

  return null
}
