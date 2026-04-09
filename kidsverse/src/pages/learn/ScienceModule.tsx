import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

interface ScienceTopic {
  id: string;
  title: string;
  emoji: string;
  color: string;
  facts: string[];
  funFact: string;
}

const scienceTopics: ScienceTopic[] = [
  {
    id: 'solar', title: 'The Solar System', emoji: '🪐', color: 'bg-kv-blue',
    facts: [
      'Our Sun is a giant ball of hot gas that gives us light and warmth.',
      'There are 8 planets in our solar system: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune.',
      'Jupiter is the biggest planet — it could fit over 1,300 Earths inside it!',
      'Saturn has beautiful rings made of ice and rock pieces.',
    ],
    funFact: 'If you could drive a car at highway speed to the Sun, it would take over 170 years to get there!',
  },
  {
    id: 'water', title: 'The Water Cycle', emoji: '💧', color: 'bg-kv-cyan',
    facts: [
      'Water exists in three forms: liquid (water), solid (ice), and gas (water vapor).',
      'The Sun heats water in oceans, lakes, and rivers, turning it into vapor — this is called evaporation.',
      'Water vapor rises into the sky, cools down, and forms tiny water droplets — this makes clouds!',
      'When clouds get heavy enough, water falls back down as rain, snow, or hail — this is precipitation.',
    ],
    funFact: 'The water you drink today is the same water that dinosaurs drank millions of years ago!',
  },
  {
    id: 'plants', title: 'How Plants Grow', emoji: '🌱', color: 'bg-kv-green',
    facts: [
      'Plants make their own food using sunlight, water, and air — this process is called photosynthesis.',
      'Roots absorb water and nutrients from the soil through tiny root hairs.',
      'Leaves capture sunlight and use a green chemical called chlorophyll to make food.',
      'Flowers help plants reproduce by attracting bees and butterflies to spread pollen.',
    ],
    funFact: 'The tallest tree in the world is a redwood named Hyperion — it is taller than the Statue of Liberty!',
  },
  {
    id: 'dinosaurs', title: 'Dinosaurs', emoji: '🦕', color: 'bg-kv-orange',
    facts: [
      'Dinosaurs lived on Earth over 65 million years ago, long before humans existed.',
      'Some dinosaurs were huge (like Brachiosaurus) and some were tiny (like Microraptor, the size of a chicken).',
      'Scientists learn about dinosaurs from fossils — preserved bones and footprints found in rocks.',
      'Birds are actually living descendants of small meat-eating dinosaurs!',
    ],
    funFact: 'The T-Rex had teeth as long as bananas and could bite with enough force to crush a car!',
  },
  {
    id: 'body', title: 'The Human Body', emoji: '🫀', color: 'bg-kv-red',
    facts: [
      'Your heart pumps blood through over 60,000 miles of blood vessels in your body.',
      'Your brain has about 86 billion neurons that send messages faster than a race car!',
      'Bones are alive and constantly growing — you have 206 bones when you are fully grown.',
      'Your lungs breathe in about 2,400 gallons of air every single day.',
    ],
    funFact: 'Your nose can remember 50,000 different smells, and your ears never stop growing!',
  },
  {
    id: 'weather', title: 'Weather & Climate', emoji: '🌦️', color: 'bg-kv-purple',
    facts: [
      'Weather changes from day to day, but climate is the average weather pattern over many years.',
      'Lightning is a giant spark of electricity that is hotter than the surface of the Sun!',
      'Rainbows appear when sunlight passes through raindrops and splits into different colors.',
      'Tornadoes are spinning columns of air with winds that can reach over 300 miles per hour.',
    ],
    funFact: 'A single thunderstorm can release more energy than an atomic bomb!',
  },
];

export default function ScienceModule() {
  const navigate = useNavigate();
  const { profileId } = useParams<{ profileId: string }>();
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [expandedFact, setExpandedFact] = useState<number | null>(null);

  return (
    <div className="kv-page">
      <header className="mb-6">
        <button onClick={() => navigate(`/kids/${profileId}`)} className="kv-button-base bg-kv-gray-200 text-kv-gray-600 px-4 py-2 text-sm mb-4" aria-label="Back to home">← Home</button>
        <h1 className="text-3xl font-display text-kv-purple">Science Facts</h1>
        <p className="text-kv-gray-500 mt-1">Explore amazing science topics! Tap to learn more.</p>
      </header>

      <div className="space-y-4">
        {scienceTopics.map((topic) => {
          const isExpanded = expandedTopic === topic.id;
          return (
            <motion.div
              key={topic.id}
              layout
              className={`kv-card-interactive ${isExpanded ? 'ring-2 ring-kv-purple' : ''}`}
              onClick={() => { setExpandedTopic(isExpanded ? null : topic.id); setExpandedFact(null); }}
              aria-expanded={isExpanded}
              aria-label={`${topic.title} — tap to ${isExpanded ? 'collapse' : 'expand'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 ${topic.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-button`}>
                  <span className="text-3xl" aria-hidden="true">{topic.emoji}</span>
                </div>
                <h2 className="text-xl font-bold text-kv-gray-800 flex-1">{topic.title}</h2>
                <motion.span animate={{ rotate: isExpanded ? 180 : 0 }} className="text-kv-gray-400 text-xl" aria-hidden="true">▼</motion.span>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-3" onClick={(e) => e.stopPropagation()}>
                      {topic.facts.map((fact, i) => (
                        <motion.button
                          key={i}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: i * 0.1 }}
                          onClick={() => setExpandedFact(expandedFact === i ? null : i)}
                          className={`w-full text-left kv-card py-3 px-4 transition-colors cursor-pointer ${
                            expandedFact === i ? 'bg-kv-purple/10 ring-2 ring-kv-purple/30' : 'bg-kv-gray-50 hover:bg-kv-gray-100'
                          }`}
                          aria-expanded={expandedFact === i}
                          aria-label={`Fact ${i + 1}: ${fact}`}
                        >
                          <p className="text-sm md:text-base text-kv-gray-700 leading-relaxed">{fact}</p>
                        </motion.button>
                      ))}

                      <motion.div
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="kv-card bg-kv-yellow/20 border-2 border-kv-yellow"
                      >
                        <p className="text-sm font-bold text-kv-gray-600 mb-1">🤯 Fun Fact:</p>
                        <p className="text-sm text-kv-gray-700">{topic.funFact}</p>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
