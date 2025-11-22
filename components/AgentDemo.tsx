"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "agent";
  content: string;
  timestamp: Date;
}

export default function AgentDemo({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "agent",
      content: "Hello! I'm your AI Business Agent. I can help with customer inquiries, lead qualification, product information, and more. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("pricing")) {
      return "We offer flexible pricing plans starting at $199/month for small businesses, $499/month for growing teams, and custom enterprise solutions. Each plan includes 24/7 support and unlimited conversations. Would you like me to help you find the right plan for your needs?";
    }

    if (lowerMessage.includes("integrate") || lowerMessage.includes("integration")) {
      return "Our AI agent integrates seamlessly with popular platforms including Slack, Microsoft Teams, Salesforce, HubSpot, Zendesk, and more. We also provide REST APIs and webhooks for custom integrations. Setup typically takes less than 15 minutes. What platform are you looking to integrate with?";
    }

    if (lowerMessage.includes("demo") || lowerMessage.includes("trial")) {
      return "Great! We offer a 14-day free trial with full access to all features. No credit card required. I can set that up for you right now. What's your business email address?";
    }

    if (lowerMessage.includes("features") || lowerMessage.includes("capabilities")) {
      return "Our AI agent offers: 24/7 customer support automation, intelligent lead qualification, multi-channel support (web, email, SMS), sentiment analysis, conversation analytics, CRM integration, custom knowledge base training, and multilingual support. Which feature interests you most?";
    }

    if (lowerMessage.includes("lead") || lowerMessage.includes("qualify")) {
      return "Our lead qualification system automatically scores and categorizes leads based on your criteria. It captures contact information, assesses intent and budget, identifies pain points, and routes high-value prospects to your sales team instantly. Businesses typically see 40% improvement in sales efficiency.";
    }

    if (lowerMessage.includes("support") || lowerMessage.includes("customer service")) {
      return "The AI agent handles common customer inquiries instantly, escalates complex issues to human agents when needed, and learns from every interaction to improve over time. It maintains context across conversations and can access your knowledge base to provide accurate answers. Average response time is under 2 seconds.";
    }

    if (lowerMessage.includes("how") || lowerMessage.includes("work")) {
      return "Our AI agent uses advanced natural language processing to understand customer intent, accesses your business knowledge base for accurate information, maintains conversation context for personalized responses, and continuously learns from interactions. You can customize its personality, tone, and decision-making rules to match your brand.";
    }

    if (lowerMessage.includes("train") || lowerMessage.includes("custom")) {
      return "You can train the agent on your specific business by uploading documents, FAQs, product catalogs, and conversation examples. The system learns your industry terminology, company policies, and preferred communication style. Most businesses have their agent fully trained and deployed within 48 hours.";
    }

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("hey")) {
      return "Hello! I'm here to show you how our AI agent can transform your business operations. What would you like to know about? Pricing, features, integrations, or something else?";
    }

    return "That's a great question! Our AI agent is designed to handle a wide range of business scenarios. Based on your needs, I'd recommend scheduling a personalized demo with our team to explore how we can best serve your specific use case. Would you like me to connect you with a specialist, or is there something specific about our AI capabilities you'd like to know?";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(input);
      const agentMessage: Message = {
        role: "agent",
        content: response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, agentMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 backdrop-blur-lg rounded-full p-2">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">AI Business Agent</h3>
              <p className="text-sm text-indigo-100">Live Demo - Try it now!</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${
                message.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                }`}
              >
                {message.role === "user" ? (
                  <User className="w-5 h-5" />
                ) : (
                  <Bot className="w-5 h-5" />
                )}
              </div>
              <div
                className={`max-w-[70%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.content}</p>
                <p
                  className={`text-xs mt-2 ${
                    message.role === "user"
                      ? "text-indigo-200"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                <Bot className="w-5 h-5" />
              </div>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:bg-gray-800 dark:text-white"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            This is a demo. Try asking about pricing, features, or integrations!
          </p>
        </div>
      </div>
    </div>
  );
}
