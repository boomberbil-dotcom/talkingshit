"use client"

import { useEffect, useRef } from "react"

export default function HomePage() {
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const handleFirstClick = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(console.error)
      }
      document.removeEventListener("click", handleFirstClick)
    }

    document.addEventListener("click", handleFirstClick)
    return () => document.removeEventListener("click", handleFirstClick)
  }, [])

  return (
    <div className="min-h-screen bg-black flex flex-col justify-between items-center relative overflow-hidden">
      <audio ref={audioRef} loop>
        <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mymusic-TZJAPzFRrnPlK1Q79R9ZY3nUdpQchC.wav" type="audio/wav" />
        Your browser does not support the audio element.
      </audio>

      <div className="absolute top-2 right-2 z-20">
        <p className="font-mono text-white text-xs opacity-70">Click anywhere to start audio</p>
      </div>

      {/* Top pixel text */}
      <div className="z-10 pt-8 px-4">
        <h1 className="font-mono text-white text-4xl md:text-6xl lg:text-8xl font-bold tracking-wider text-center">
          STOP TALKING $SHIT
        </h1>
      </div>

      {/* Video container - centered */}
      <div className="flex-1 flex items-center justify-center w-full px-4">
        <video autoPlay loop muted playsInline className="max-w-full max-h-[70vh] object-contain">
          <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TalkingShit-GGAktLe75qGBaGmG4yOCVWPY9EJbYI.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Bottom pixel text */}
      <div className="z-10 pb-8 px-4">
        <p className="font-mono text-white text-xl md:text-2xl lg:text-3xl font-bold tracking-wider text-center">
          CA: To Be Announced
        </p>
      </div>
    </div>
  )
}
