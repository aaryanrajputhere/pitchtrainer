import { useNavigate } from "react-router-dom";
import {
  Play,
  Headphones,
  Target,
  CheckCircle,
  Music,
  Guitar,
  Piano,
  Mic,
  Star,
  ArrowRight,
  Volume2,
} from "lucide-react";

interface FloatingNoteProps {
  delay: number;
  duration: number;
}

const LandingPage = () => {
  const navigate = useNavigate();
  
  const FloatingNote = ({ delay, duration }: FloatingNoteProps) => (
    <div
      className="absolute opacity-20 animate-bounce"
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    >
      <Music className="w-6 h-6 text-purple-400" />
    </div>
  );

  const WaveBackground = () => (
    <div className="absolute inset-0 overflow-hidden">
      <svg className="absolute w-full h-full" viewBox="0 0 1200 800">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4B3F72" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#9D4EDD" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,400 Q300,200 600,400 T1200,400 V800 H0 Z"
          fill="url(#waveGradient)"
          className="animate-pulse"
        />
        <path
          d="M0,500 Q400,300 800,500 T1200,500 V800 H0 Z"
          fill="url(#waveGradient)"
          className="animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </svg>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-gray-50 font-sans overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <WaveBackground />

        <FloatingNote delay={0} duration={4} />
        <FloatingNote delay={1.5} duration={3.5} />
        <FloatingNote delay={3} duration={4.5} />

        <div className="relative z-10 text-center max-w-4xl">
          <div className="mb-6 flex justify-center">
            <div className="bg-gradient-to-r from-purple-500 to-teal-400 p-4 rounded-full">
              <Volume2 className="w-8 h-8 text-white" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-teal-200 bg-clip-text text-transparent leading-tight">
            Train your ears.
            <br />
            <span className="text-purple-400">Play better music.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto font-light">
            A fun game that turns interval recognition into second nature.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={() => navigate('/games/interval')}
              className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center gap-2"
            >
              <Play className="w-5 h-5" />
              Try Free Beta
            </button>
            <span className="text-gray-400 text-sm">
              No signup required • 5 minutes to better ears
            </span>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            How It{" "}
            <span className="text-transparent bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text">
              Works
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Headphones className="w-12 h-12" />,
                title: "🎧 Listen",
                description: "Hear two notes played in sequence or harmony",
                color: "from-purple-600 to-purple-400",
              },
              {
                icon: <Target className="w-12 h-12" />,
                title: "🎯 Guess",
                description: "Choose the interval from multiple choice options",
                color: "from-purple-500 to-teal-500",
              },
              {
                icon: <CheckCircle className="w-12 h-12" />,
                title: "✅ Learn",
                description:
                  "Get instant feedback with fretboard and piano visuals",
                color: "from-teal-600 to-teal-400",
              },
            ].map((step, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div
                  className={`bg-gradient-to-br ${step.color} p-6 rounded-2xl mb-6 mx-auto w-fit transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-purple-500/20`}
                >
                  <div className="text-white">{step.icon}</div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {step.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Why It{" "}
            <span className="text-transparent bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text">
              Matters
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Guitar className="w-8 h-8" />,
                title: "Learn songs by ear faster",
                description:
                  "Stop relying on tabs. Hear the music and play it instantly.",
                gradient: "from-purple-600 to-purple-400",
              },
              {
                icon: <Piano className="w-8 h-8" />,
                title: "Solo with confidence",
                description:
                  "Know exactly which notes will sound good before you play them.",
                gradient: "from-purple-500 to-teal-500",
              },
              {
                icon: <Mic className="w-8 h-8" />,
                title: "Recognize chords & melodies instantly",
                description:
                  "Understand the musical language happening around you.",
                gradient: "from-teal-600 to-teal-400",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-purple-500/50 transition-all duration-300 group hover:transform hover:scale-105"
              >
                <div
                  className={`bg-gradient-to-r ${benefit.gradient} p-3 rounded-xl w-fit mb-6 group-hover:shadow-lg transition-all duration-300`}
                >
                  <div className="text-white">{benefit.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">
                  {benefit.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Preview Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            See It In{" "}
            <span className="text-transparent bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text">
              Action
            </span>
          </h2>

          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="bg-gradient-to-br from-slate-800 to-slate-700 p-8 rounded-3xl border border-slate-600/50 shadow-2xl">
                <div className="bg-slate-900 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">
                      Perfect 5th
                    </h3>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i <= 4
                              ? "text-yellow-400 fill-current"
                              : "text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Perfect 4th",
                      "Perfect 5th",
                      "Major 6th",
                      "Minor 7th",
                    ].map((interval, i) => (
                      <button
                        key={i}
                        className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          i === 1
                            ? "bg-green-600 text-white"
                            : "bg-slate-700 text-gray-300 hover:bg-slate-600"
                        }`}
                      >
                        {interval}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-r from-purple-600 to-teal-600 text-white px-6 py-2 rounded-full text-sm font-medium inline-block">
                    Streak: 12 🔥
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <h3 className="text-3xl font-bold mb-6 text-white">
                Features You'll Love
              </h3>
              <div className="space-y-4">
                {[
                  "🎮 Gamified learning with streaks & achievements",
                  "📱 Works on any device, anywhere",
                  "🎯 Adaptive difficulty that grows with you",
                  "📊 Track your progress over time",
                  "🎼 Visual feedback with guitar/piano displays",
                ].map((feature, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-teal-500 rounded-full"></div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-white">
            What{" "}
            <span className="text-transparent bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text">
              Musicians
            </span>{" "}
            Say
          </h2>

          <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-3xl border border-slate-700/50">
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  className="w-6 h-6 text-yellow-400 fill-current"
                />
              ))}
            </div>
            <blockquote className="text-2xl md:text-3xl text-gray-200 italic mb-6 leading-relaxed">
              "Finally, ear training that feels like a game instead of homework.
              My improvisation has improved dramatically!"
            </blockquote>
            <p className="text-purple-400 font-semibold">
              — Sarah M., Guitar Teacher
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 text-center relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-teal-200 bg-clip-text text-transparent leading-tight">
            Your ears are your superpower.
          </h2>
          <p className="text-xl text-gray-300 mb-8">Start training today.</p>

          <button 
            onClick={() => navigate('/games/interval')}
            className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 text-white px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 flex items-center gap-3 mx-auto"
          >
            Try Free Beta
            <ArrowRight className="w-6 h-6" />
          </button>

          <p className="text-gray-500 text-sm mt-6">
            Join thousands of musicians improving their ears daily
          </p>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
