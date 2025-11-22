"use client";

import { useState } from "react";
import { Bot, MessageSquare, Zap, TrendingUp, CheckCircle, ArrowRight, Sparkles } from "lucide-react";
import AgentDemo from "@/components/AgentDemo";
import PricingSection from "@/components/PricingSection";

export default function Home() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/20 backdrop-blur-lg rounded-full p-4">
                <Bot className="w-16 h-16" />
              </div>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              AI Business Agent
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-indigo-100 max-w-3xl mx-auto">
              Automate customer support, qualify leads, and scale your operations 24/7 with intelligent AI agents
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowDemo(true)}
                className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-indigo-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Try Live Demo <ArrowRight className="w-5 h-5" />
              </button>
              <a
                href="#pricing"
                className="bg-indigo-700/50 backdrop-blur-lg text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-indigo-700/70 transition-all border-2 border-white/30 flex items-center justify-center gap-2"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Powerful Features for Modern Businesses
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Everything you need to automate and scale your business operations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<MessageSquare className="w-10 h-10 text-indigo-600" />}
              title="24/7 Customer Support"
              description="Instant responses to customer inquiries across all channels. Never miss a conversation."
            />
            <FeatureCard
              icon={<Zap className="w-10 h-10 text-indigo-600" />}
              title="Lead Qualification"
              description="Automatically qualify and score leads based on your criteria. Focus on high-value prospects."
            />
            <FeatureCard
              icon={<TrendingUp className="w-10 h-10 text-indigo-600" />}
              title="Business Intelligence"
              description="Get insights from customer conversations. Make data-driven decisions faster."
            />
            <FeatureCard
              icon={<Sparkles className="w-10 h-10 text-indigo-600" />}
              title="Natural Conversations"
              description="Advanced AI that understands context and provides human-like responses."
            />
            <FeatureCard
              icon={<CheckCircle className="w-10 h-10 text-indigo-600" />}
              title="Easy Integration"
              description="Connect with your existing tools and workflows in minutes. No technical expertise required."
            />
            <FeatureCard
              icon={<Bot className="w-10 h-10 text-indigo-600" />}
              title="Custom Training"
              description="Train the agent on your specific business knowledge and processes."
            />
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Perfect for Every Industry
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <UseCaseCard
              title="E-commerce"
              items={["Order tracking", "Product recommendations", "Returns handling"]}
            />
            <UseCaseCard
              title="SaaS"
              items={["Onboarding support", "Feature guidance", "Billing inquiries"]}
            />
            <UseCaseCard
              title="Real Estate"
              items={["Property inquiries", "Appointment booking", "Lead qualification"]}
            />
            <UseCaseCard
              title="Healthcare"
              items={["Appointment scheduling", "Patient information", "FAQ responses"]}
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 text-indigo-100">
            Join hundreds of businesses already using AI agents to scale their operations
          </p>
          <button
            onClick={() => setShowDemo(true)}
            className="bg-white text-indigo-600 px-10 py-5 rounded-lg font-semibold text-lg hover:bg-indigo-50 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
          >
            Get Started Now
          </button>
        </div>
      </section>

      {/* Demo Modal */}
      {showDemo && <AgentDemo onClose={() => setShowDemo(false)} />}
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl hover:shadow-xl transition-shadow">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}

function UseCaseCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4 text-indigo-600">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
