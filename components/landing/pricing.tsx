import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "$99",
    description: "Perfect for getting started",
    features: ["100 voice calls/month", "Single language support", "Basic analytics", "Email support"],
    cta: "Start Free Trial",
  },
  {
    name: "Professional",
    price: "$499",
    description: "For growing teams",
    features: [
      "5,000 voice calls/month",
      "All languages",
      "Advanced analytics",
      "Priority support",
      "Custom voices",
      "API access",
    ],
    cta: "Get Started",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large deployments",
    features: [
      "Unlimited voice calls",
      "Dedicated support",
      "Custom integrations",
      "SLA guarantee",
      "Advanced security",
    ],
    cta: "Contact Sales",
  },
]

export default function LandingPricing() {
  return (
    <section id="pricing" className="py-20 sm:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-balance text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-balance text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect plan for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-lg border transition-colors ${
                plan.featured
                  ? "bg-primary border-primary shadow-lg shadow-primary/20"
                  : "bg-muted border-border hover:border-primary/50"
              } p-8`}
            >
              <h3
                className={`text-2xl font-bold mb-2 ${plan.featured ? "text-primary-foreground" : "text-foreground"}`}
              >
                {plan.name}
              </h3>
              <p className={`text-sm mb-4 ${plan.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {plan.description}
              </p>
              <div
                className={`text-4xl font-bold mb-6 ${plan.featured ? "text-primary-foreground" : "text-foreground"}`}
              >
                {plan.price}
              </div>
              <Button
                className={`w-full mb-8 ${
                  plan.featured
                    ? "bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                }`}
              >
                {plan.cta}
              </Button>
              <ul className="space-y-3">
                {plan.features.map((feature, fIndex) => (
                  <li
                    key={fIndex}
                    className={`flex items-center gap-2 text-sm ${plan.featured ? "text-primary-foreground" : "text-foreground"}`}
                  >
                    <Check className="w-4 h-4 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
