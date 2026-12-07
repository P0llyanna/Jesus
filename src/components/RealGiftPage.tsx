import React from 'react';
import realGift1 from '../assets/real-gift-1.jpg';
import realGift2 from '../assets/real-gift-2.jpg';
import realGift3 from '../assets/real-gift-3.jpg';
import realGift4 from '../assets/real-gift-4.jpg';
import './RealGiftPage.css';

interface StorySlide {
  id: string;
  src: string;
  alt: string;
}

const STORY_SLIDES: StorySlide[] = [
  {
    id: 'beyond-santa',
    src: realGift1,
    alt: 'Beyond Santa and Parties: Christmas is about the birth of Jesus, God’s greatest gift to the world.',
  },
  {
    id: 'who-is-jesus',
    src: realGift2,
    alt: 'Who is Jesus? Jesus is God who came down to earth in human form as one of us.',
  },
  {
    id: 'his-teachings',
    src: realGift3,
    alt: 'His Teachings: Love God, love people, forgive freely, and reflect love, kindness, and hope.',
  },
  {
    id: 'why-celebrate',
    src: realGift4,
    alt: 'Why Celebrate His Birthday? Because a Saviour came to rescue us out of love.',
  },
];

export const RealGiftPage: React.FC = () => {
  return (
    <div className="real-gift-page" aria-label="The Real Gift">
      {STORY_SLIDES.map((slide) => (
        <section key={slide.id} className="real-gift-slide">
          <img
            src={slide.src}
            alt={slide.alt}
            className="real-gift-slide__image"
          />
        </section>
      ))}
    </div>
  );
};
