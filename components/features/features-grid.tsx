'use client';

import { motion } from 'framer-motion';
import { BrainCircuit, Clapperboard, Download, Mic, Pi,  Timer } from 'lucide-react';
import { FeatureCard } from './feature-card';

const features = [
  {
    title: 'AI Voiceovers & Audio Sync',
    description: 'Add lifelike voiceovers in multiple styles & languages. Auto-sync with the animation timeline.',
    icon: Mic,
  },
  {
    title: 'Timeline Control',
    description: "Fine-tune animations with a simple editor — mix prompt-driven changes with manual adjustments.",
    icon: Timer,
  },
  {
    title: 'Interactive Preview',
    description: 'See your animation live in the browser before exporting.',
    icon: Clapperboard,
  },
  {
    title: 'Export in Any Format',
    description: 'Download as MP4, WebM, GIF, or even embed directly into your website.',
    icon: Download,
  },
  {
    title: 'Powered by AI + Manim.js',
    description: 'The reliability of Manim-style animations combined with AI’s creativity and speed.',
    icon: BrainCircuit,
  },
  {
    title: 'Math & Diagrams Made Easy',
    description: 'Perfect for educators — generate mathematical visualizations, graphs, and explainer animations instantly.',
    icon: Pi,
  },
];

export function FeaturesGrid() {
  return (
    <div id='features' className="py-24 h-screen bg-gradient-to-b from-background/50 to-background">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-4"
        >
          Elevate your SEO efforts.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xl text-muted-foreground text-center mb-16 max-w-2xl mx-auto"
        >
          Harness the power of AI, making search engine optimization intuitive and effective for all skill levels.
        </motion.p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}