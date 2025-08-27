'use client'

import Image from "next/image"
import { LineChart, Line, ResponsiveContainer } from "recharts"
import { motion } from "framer-motion"
import { Target } from "lucide-react"

const data = [
  { value: 40000 },
  { value: 35000 },
  { value: 45000 },
  { value: 55000 },
  { value: 47000 },
  { value: 57000 },
  { value: 55000 },
  { value: 60000 },
  { value: 58000 },
  { value: 65000 },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
}

const fadeInScale = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
}

export default function SeoDashboard() {
  return (
    <div id="dash" className="w-full bg-black min-h-screen sm:py-20 py-12 px-4 md:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div 
          className="text-center space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white max-w-3xl mx-auto leading-tight">
            Harness the power of AI, making Creative production grade animated videos using minimal effort
          </h1>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* SEO Goal Setting Card */}
          <motion.div 
            className="rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInScale}
            transition={{ duration: 0.5 }}
          >
            <div className="w-24 h-16 relative">
            <div >
              <Target className="text-purple-500"/>
            </div>

            </div>
            <h2 className="text-2xl font-bold text-white">Prompt-to-Animation</h2>
            <p className="text-zinc-400">
              Helps to easily generate animation with single prompt
            </p>
          </motion.div>

          {/* Dashboard Card */}
          <motion.div 
            className="rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInScale}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-400">Smart AI Editing</span>
                <div>
                  <span className="text-2xl font-bold text-white">10.15%</span>
                  <span className="text-green-500 ml-1">+5.6%</span>
                </div>
              </div>
              <div className="h-[100px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line
                      type="natural"
                      dataKey="value"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white">User-friendly Video Editor</h2>
            <p className="text-zinc-400">
             Improvise specific parts of video by reprompting the genrator
            </p>
          </motion.div>

          {/* Visual Reports Card */}
          <motion.div 
            className="rounded-2xl bg-gradient-to-b from-zinc-900 to-zinc-950 p-6 space-y-4 md:col-span-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInScale}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-zinc-400">Transcoding Control</span>
                <div>
                  <span className="text-2xl font-bold text-white">76.9K</span>
                  <span className="text-green-500 ml-1">+14.8%</span>
                </div>
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white">High quality Animations at your fingertip</h2>
            <p className="text-zinc-400">
              Generate Animations in different video transcodings 
            </p>
          </motion.div>


        </div>
      </div>
    </div>
  )
}

