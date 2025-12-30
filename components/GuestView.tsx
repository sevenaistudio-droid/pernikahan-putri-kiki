
import React, { useState, useEffect, useRef } from 'react';
import { WeddingConfig, RSVP } from '../types';
import GigiBalang from './GigiBalang';
import Countdown from './Countdown';
import RSVPForm from './RSVPForm';
import { Calendar, MapPin, Clock, Music, Volume2, VolumeX, Heart, Lock } from 'lucide-react';

interface GuestViewProps {
  config: WeddingConfig;
  rsvps: RSVP[];
  onAddRSVP: (rsvp: RSVP) => void;
}

const GuestView: React.FC<GuestViewProps> = ({ config, rsvps, onAddRSVP }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [hasOpened, setHasOpened] = useState(false);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleOpen = () => {
    setHasOpened(true);
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-betawi-cream font-body text-gray-800">
      {/* Background Music */}
      <audio ref={audioRef} src={config.musicUrl} loop />
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-50 bg-betawi-dark p-3 rounded-full shadow-2xl text-betawi-gold hover:scale-110 transition-transform"
      >
        {isPlaying ? <Volume2 size={24} /> : <VolumeX size={24} />}
      </button>

      {/* Intro / Cover */}
      <section className="h-screen relative flex flex-col items-center justify-center text-center p-6 overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://picsum.photos/seed/wedding-cover/1200/800" 
          className="absolute inset-0 w-full h-full object-cover"
          alt="Wedding Cover"
        />
        
        <div className="relative z-20 text-white animate-fade-in space-y-4">
          <p className="tracking-[0.3em] uppercase text-betawi-gold font-semibold">The Wedding of</p>
          <h1 className="font-title text-6xl md:text-8xl my-4 text-betawi-gold drop-shadow-lg">
            {config.groomName} & {config.brideName}
          </h1>
          <p className="text-xl italic font-light">{new Date(config.weddingDate).toLocaleDateString('id-ID', { dateStyle: 'long' })}</p>
          
          <button 
            onClick={handleOpen}
            className="mt-12 bg-betawi-gold text-betawi-dark px-8 py-3 rounded-full font-bold shadow-xl hover:bg-white transition-all flex items-center gap-2 mx-auto group"
          >
            <Heart className="group-hover:fill-betawi-dark transition-all" />
            Buka Undangan
          </button>
        </div>
        
        <GigiBalang className="absolute top-0 z-30" />
        <GigiBalang className="absolute bottom-0 z-30" position="bottom" />
      </section>

      {/* Content */}
      <div className={`transition-opacity duration-1000 ${hasOpened ? 'opacity-100' : 'opacity-0'}`}>
        
        {/* Bride & Groom */}
        <section className="py-20 px-6 max-w-4xl mx-auto text-center">
          <h2 className="font-title text-4xl text-betawi-dark mb-4">Assalamu’alaikum Wr. Wb.</h2>
          <p className="mb-12 text-gray-600 max-w-2xl mx-auto">
            Dengan memohon rahmat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:
          </p>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="w-48 h-48 mx-auto rounded-full border-4 border-betawi-gold p-1 overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/groom/300/300" className="w-full h-full object-cover rounded-full" alt="Groom" />
              </div>
              <h3 className="font-title text-3xl text-betawi-dark">{config.groomFullName}</h3>
              <p className="text-sm text-gray-500 italic">Putra dari Bapak Fulan & Ibu Fulanah</p>
            </div>
            
            <div className="font-title text-5xl text-betawi-gold md:block hidden">&</div>
            
            <div className="space-y-4">
              <div className="w-48 h-48 mx-auto rounded-full border-4 border-betawi-gold p-1 overflow-hidden shadow-xl">
                <img src="https://picsum.photos/seed/bride/300/300" className="w-full h-full object-cover rounded-full" alt="Bride" />
              </div>
              <h3 className="font-title text-3xl text-betawi-dark">{config.brideFullName}</h3>
              <p className="text-sm text-gray-500 italic">Putri dari Bapak Fulan & Ibu Fulanah</p>
            </div>
          </div>
        </section>

        {/* Event Details */}
        <section className="py-20 bg-betawi-dark text-betawi-cream relative">
          <GigiBalang className="absolute top-0 opacity-20" />
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-betawi-gold p-3 rounded-lg text-betawi-dark"><Calendar /></div>
                <h3 className="font-title text-3xl text-betawi-gold">Akad Nikah</h3>
              </div>
              <div className="space-y-4">
                <p className="flex items-center gap-3"><Clock className="text-betawi-gold" /> {config.ceremonyTime}</p>
                <p className="flex items-start gap-3"><MapPin className="text-betawi-gold flex-shrink-0" /> {config.locationName}</p>
                <p className="text-sm opacity-70 ml-8">{config.locationAddress}</p>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-betawi-gold p-3 rounded-lg text-betawi-dark"><Heart /></div>
                <h3 className="font-title text-3xl text-betawi-gold">Resepsi</h3>
              </div>
              <div className="space-y-4">
                <p className="flex items-center gap-3"><Clock className="text-betawi-gold" /> {config.receptionTime}</p>
                <p className="flex items-start gap-3"><MapPin className="text-betawi-gold flex-shrink-0" /> {config.locationName}</p>
                <p className="text-sm opacity-70 ml-8">{config.locationAddress}</p>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
             <a 
               href={config.googleMapsUrl} 
               target="_blank" 
               rel="noreferrer"
               className="inline-flex items-center gap-2 bg-betawi-gold text-betawi-dark px-10 py-4 rounded-full font-bold shadow-2xl hover:bg-white transition-all"
             >
               <MapPin /> Lihat Lokasi di Google Maps
             </a>
          </div>

          <div className="mt-20 px-6">
            <h3 className="text-center font-title text-3xl text-betawi-gold mb-8">Menuju Hari Bahagia</h3>
            <Countdown targetDate={config.weddingDate} />
          </div>
          <GigiBalang className="absolute bottom-0 opacity-20" position="bottom" />
        </section>

        {/* Gallery */}
        <section className="py-20 px-6 max-w-6xl mx-auto">
          <h2 className="font-title text-4xl text-betawi-dark text-center mb-12">Galeri Foto</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {config.galleryImages.map((img, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform">
                <img src={img} className="w-full h-full object-cover" alt={`Gallery ${i}`} />
              </div>
            ))}
          </div>
        </section>

        {/* RSVP & Wishes */}
        <section className="py-20 px-6 bg-betawi-cream bg-[url('https://www.transparenttextures.com/patterns/batik-motive.png')]">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-title text-4xl text-betawi-dark mb-6">Konfirmasi Kehadiran</h2>
              <p className="text-gray-600 mb-8">Mohon konfirmasikan kehadiran Bapak/Ibu/Saudara/i pada form berikut:</p>
              <RSVPForm onAddRSVP={onAddRSVP} />
            </div>

            <div>
              <h2 className="font-title text-4xl text-betawi-dark mb-6">Ucapan & Doa</h2>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {rsvps.length === 0 ? (
                  <p className="text-gray-400 italic">Belum ada ucapan...</p>
                ) : (
                  rsvps.map((rsvp) => (
                    <div key={rsvp.id} className="bg-white p-4 rounded-xl shadow border-l-4 border-betawi-gold">
                      <div className="flex justify-between items-start mb-2">
                        <span className="font-bold text-betawi-dark">{rsvp.name}</span>
                        <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full ${rsvp.status === 'hadir' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {rsvp.status === 'hadir' ? 'Hadir' : 'Berhalangan'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 italic">"{rsvp.wish}"</p>
                      <div className="text-[10px] text-gray-400 mt-2">
                        {new Date(rsvp.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 bg-betawi-dark text-betawi-gold text-center border-t-2 border-betawi-gold">
           <p className="font-title text-2xl mb-2">{config.groomName} & {config.brideName}</p>
           <p className="text-sm opacity-70">Terima kasih atas doa & restu Anda</p>
           <div className="mt-8 text-[10px] opacity-40 uppercase tracking-widest">Digital Wedding Invitation © 2024</div>
           
           {/* Admin Login Link */}
           <div className="mt-6">
             <a 
               href="#admin" 
               className="inline-flex items-center gap-1 text-[10px] text-betawi-gold/20 hover:text-betawi-gold/60 transition-colors uppercase tracking-[0.2em]"
             >
               <Lock size={10} /> Admin Login
             </a>
           </div>
        </footer>
      </div>
    </div>
  );
};

export default GuestView;
