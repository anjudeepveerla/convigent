const features = [
  {
    title: "Multi-Language Support",
    description: "Support for Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Marathi, and Gujarati",
    icon: "🗣️",
  },
  {
    title: "Advanced AI Models",
    description: "Powered by GPT-4, Claude 3, and other state-of-the-art language models",
    icon: "🧠",
  },
  {
    title: "Voice Cloning",
    description: "Create custom voice profiles from just 30 seconds of audio",
    icon: "🎙️",
  },
  {
    title: "Flexible Scheduling",
    description: "Run campaigns hourly, daily, weekly, monthly, or yearly",
    icon: "📅",
  },
  {
    title: "Knowledge Base Integration",
    description: "Upload PDFs, documents, and CSVs for intelligent context",
    icon: "📚",
  },
  {
    title: "Real-Time Analytics",
    description: "Track call metrics, success rates, and detailed logs",
    icon: "📊",
  },
]

export default function LandingFeatures() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to deploy AI voice agents at scale
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
