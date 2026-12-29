'use client';

import { useEffect, useRef, useState } from 'react';

const prompts = {
  en: 'Play video. It will load from YouTube.',
  de: 'Video abspielen. Es wird von YouTube geladen.',
  es: 'Reproducir vídeo. Se cargará desde YouTube.',
  fr: 'Lire la vidéo. Elle sera chargée depuis YouTube.',
};

type Props = {
  videoId: string;
  title: string;
  lang: keyof typeof prompts;
};

export function YouTubeVideo({ videoId, title, lang }: Props) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLIFrameElement>(null);
  const poster = videoId === 'ZVTpQMXpA6c' ? 'H7Pro-preview.jpeg' : 'hero-preview.jpeg';

  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <div className="youtube-video">
      {playing ? (
        <iframe
          ref={player}
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <>
          <button
            type="button"
            style={videoId === 'MUTXKwlA8Ug' ? {
              backgroundImage: 'url(/images/S9Max.jpg)',
              backgroundPosition: 'left center',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              // The square photo occupies 9/16 of the player width.
              paddingLeft: '56.25%',
            } : { backgroundImage: `url(/images/${poster})` }}
            onClick={() => setPlaying(true)}
          >
            <svg aria-hidden="true" width="56" height="56" viewBox="0 0 56 56">
              <circle cx="28" cy="28" r="26" fill="black" stroke="white" strokeWidth="2" />
              <path d="M22 16v24l19-12z" fill="white" />
            </svg>
            <span>{prompts[lang]}</span>
            <span className="sr-only"> {title}</span>
          </button>
          <noscript>
            <a href={`https://www.youtube.com/watch?v=${videoId}`}>{prompts[lang]} {title}</a>
          </noscript>
        </>
      )}
    </div>
  );
}
