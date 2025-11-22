"use client";

import { Check } from "lucide-react";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Choose the plan that fits your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <PricingCard
            name="Starter"
            price="199"
            description="Perfect for small businesses getting started with AI"
            features={[
              "Up to 1,000 conversations/month",
              "Email & web chat support",
              "Basic analytics dashboard",
              "Knowledge base (up to 100 docs)",
              "1 integration",
              "Email support",
            ]}
            highlighted={false}
          />

          <PricingCard
            name="Professional"
            price="499"
            description="For growing businesses that need more power"
            features={[
              "Up to 10,000 conversations/month",
              "Multi-channel support",
              "Advanced analytics & reporting",
              "Unlimited knowledge base",
              "5 integrations",
              "Lead qualification",
              "Priority support",
              "Custom branding",
            ]}
            highlighted={true}
          />

          <PricingCard
            name="Enterprise"
            price="Custom"
            description="For large organizations with custom needs"
            features={[
              "Unlimited conversations",
              "All channels supported",
              "Advanced AI customization",
              "Dedicated account manager",
              "Unlimited integrations",
              "SLA guarantee",
              "Custom training",
              "White-label options",
              "On-premise deployment",
            ]}
            highlighted={false}
          />
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            All plans include 14-day free trial • No credit card required • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}

interface PricingCardProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

function PricingCard({ name, price, description, features, highlighted }: PricingCardProps) {
  return (
    <div
      className={`rounded-2xl p-8 ${
        highlighted
          ? "bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl scale-105"
          : "bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700"
      }`}
    >
      {highlighted && (
        <div className="bg-white/20 backdrop-blur-lg text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
          Most Popular
        </div>
      )}

      <h3
        className={`text-2xl font-bold mb-2 ${
          highlighted ? "text-white" : "text-gray-900 dark:text-white"
        }`}
      >
        {name}
      </h3>

      <div className="mb-4">
        <span className="text-4xl font-bold">
          {price === "Custom" ? price : `$${price}`}
        </span>
        {price !== "Custom" && (
          <span
            className={`text-lg ${
              highlighted ? "text-indigo-100" : "text-gray-600 dark:text-gray-400"
            }`}
          >
            /month
          </span>
        )}
      </div>

      <p
        className={`mb-6 ${
          highlighted ? "text-indigo-100" : "text-gray-600 dark:text-gray-400"
        }`}
      >
        {description}
      </p>

      <ul className="space-y-3 mb-8">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <Check
              className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                highlighted ? "text-white" : "text-green-500"
              }`}
            />
            <span
              className={highlighted ? "text-indigo-100" : "text-gray-700 dark:text-gray-300"}
            >
              {feature}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
          highlighted
            ? "bg-white text-indigo-600 hover:bg-indigo-50"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        {price === "Custom" ? "Contact Sales" : "Start Free Trial"}
      </button>
    </div>
  );
}
