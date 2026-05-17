"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatLeadForm } from "./ChatLeadForm";
import { getApiUrl } from "@/lib/api";
import { AI_CHAT_ENABLED } from "@/lib/siteConfig";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

interface LeadData {
  name: string;
  email: string;
  phone: string;
}

const quickReplies = [
  "What business class travel services do you offer?",
  "Do you provide VIP airport transfers in Riyadh?",
  "How can I get a corporate travel quote?",
  "What are your office hours and location?",
];

const AI_CHAT_SESSION_KEY = "ai_chat_session_id";

function uniqueId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = sessionStorage.getItem(AI_CHAT_SESSION_KEY);
  if (!id) {
    id = crypto.randomUUID?.() ?? `session-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    sessionStorage.setItem(AI_CHAT_SESSION_KEY, id);
  }
  return id;
}

export function AIChatBox() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [userMessageCount, setUserMessageCount] = useState(0);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [pendingUserMessage, setPendingUserMessage] = useState<Message | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! 👋 I'm your AI assistant from Pivot Travels. How can I help you with premium business class travel, VIP transfers, or corporate travel planning today?",
      role: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [isStreaming, setIsStreaming] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, showLeadForm]);

  const streamAiReply = useCallback(
    async (sessionId: string, userMessageContent: string) => {
      const url = getApiUrl(
        `/api/ai/chat/stream/?session_id=${encodeURIComponent(sessionId)}&message=${encodeURIComponent(userMessageContent)}`
      );
      const assistantId = uniqueId();
      let fullText = "";

      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          content: "",
          role: "assistant",
          timestamp: new Date(),
        },
      ]);
      setIsStreaming(true);
      abortControllerRef.current = new AbortController();

      try {
        const res = await fetch(url, { signal: abortControllerRef.current.signal });
        if (!res.ok) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: "Sorry, something went wrong. Please try again." } : m
            )
          );
          return { control: "error" as const };
        }

        const reader = res.body?.getReader();
        const decoder = new TextDecoder();
        if (!reader) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: "Sorry, the response could not be loaded." } : m
            )
          );
          return { control: "error" as const };
        }

        let buffer = "";
        let firstEvent = true;
        let control: { require_lead?: boolean; safe_fallback?: string; error?: string } | null = null;

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              const data = line.slice(6).trim();
              if (data === "[DONE]") continue;
              try {
                const parsed = JSON.parse(data) as {
                  require_lead?: boolean;
                  safe_fallback?: string;
                  error?: string;
                  token?: string;
                };
                if (firstEvent && (parsed.require_lead !== undefined || parsed.safe_fallback !== undefined || parsed.error !== undefined)) {
                  firstEvent = false;
                  if (parsed.require_lead === true) {
                    control = { require_lead: true };
                    setMessages((prev) => prev.filter((m) => m.id !== assistantId));
                    break;
                  }
                  if (parsed.safe_fallback) {
                    fullText = parsed.safe_fallback;
                    setMessages((prev) =>
                      prev.map((m) => (m.id === assistantId ? { ...m, content: fullText } : m))
                    );
                    break;
                  }
                  if (parsed.error) {
                    control = { error: parsed.error };
                    setMessages((prev) =>
                      prev.map((m) =>
                        m.id === assistantId ? { ...m, content: parsed.error || "Something went wrong." } : m
                      )
                    );
                    break;
                  }
                  // require_lead: false — continue to read tokens
                } else if (parsed.token) {
                  fullText += parsed.token;
                  setMessages((prev) =>
                    prev.map((m) => (m.id === assistantId ? { ...m, content: fullText } : m))
                  );
                }
              } catch {
                // skip non-JSON lines
              }
            }
          }
          if (control) break;
        }

        return control ?? { control: "streamed" as const };
      } catch (e) {
        if ((e as Error).name === "AbortError") return { control: "aborted" as const };
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: "Sorry, the request failed. Please try again." } : m
          )
        );
        return { control: "error" as const };
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    []
  );

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: uniqueId(),
      content: input.trim(),
      role: "user",
      timestamp: new Date(),
    };
    const messageText = input.trim();
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setUserMessageCount((c) => c + 1);

    const sessionId = getOrCreateSessionId();
    const result = await streamAiReply(sessionId, messageText);
    if (result && "require_lead" in result && result.require_lead) {
      setPendingUserMessage(userMessage);
      setShowLeadForm(true);
    }
  };

  const handleLeadSubmit = async (data: LeadData) => {
    const sessionId = getOrCreateSessionId();
    setLeadCaptured(true);
    setShowLeadForm(false);

    try {
      await fetch(getApiUrl("/api/public/leads/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          source: "ai_chatbot",
          service_interest: "From AI chat",
          ai_session_id: sessionId,
        }),
      });
    } catch {
      // still show thank you and allow continued chat
    }

    const thankYouMessage: Message = {
      id: uniqueId(),
      content: `Thank you, ${data.name}! I've noted your details. Our team may reach out to you at ${data.email} or ${data.phone}. How can I continue to help you?`,
      role: "assistant",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, thankYouMessage]);

    if (pendingUserMessage) {
      const pendingContent = pendingUserMessage.content;
      setPendingUserMessage(null);
      await streamAiReply(sessionId, pendingContent);
    }
  };

  const handleQuickReply = (reply: string) => {
    const userMessage: Message = {
      id: uniqueId(),
      content: reply,
      role: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setUserMessageCount((c) => c + 1);

    const sessionId = getOrCreateSessionId();
    streamAiReply(sessionId, reply).then((result) => {
      if (result && "require_lead" in result && result.require_lead) {
        setPendingUserMessage(userMessage);
        setShowLeadForm(true);
      }
    });
  };

  // Floating AI chat disabled — set AI_CHAT_ENABLED in siteConfig to re-enable
  if (!AI_CHAT_ENABLED) return null;

  return (
    <>
      {/* Chat Toggle Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-24 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-lg flex items-center justify-center"
            aria-label="Open AI Chat"
          >
            <Bot className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed z-50 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden flex flex-col ${
              isMinimized
                ? "bottom-6 right-6 w-80"
                : "bottom-6 right-6 w-96 h-[500px] max-h-[80vh]"
            }`}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 p-4 flex items-center justify-between border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">AI Assistant</h4>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <span className="text-xs text-muted-foreground">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-1.5 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 h-[calc(100%-140px)]">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.role === "user" ? "bg-primary/20" : "bg-secondary"
                        }`}
                      >
                        {message.role === "user" ? (
                          <User className="h-4 w-4 text-primary" />
                        ) : (
                          <Bot className="h-4 w-4 text-primary" />
                        )}
                      </div>
                      <div
                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground rounded-br-none"
                            : "bg-secondary rounded-bl-none"
                        }`}
                      >
                        {message.content}
                      </div>
                    </motion.div>
                  ))}

                  {/* Lead Capture Form - shown inline */}
                  {showLeadForm && (
                    <ChatLeadForm onSubmit={handleLeadSubmit} />
                  )}

                  {/* Quick Replies */}
                  {messages.length === 1 && (
                    <div className="flex flex-wrap gap-2">
                      {quickReplies.map((reply) => (
                        <button
                          key={reply}
                          onClick={() => handleQuickReply(reply)}
                          className="text-xs px-3 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <Input
                      type="text"
                      placeholder={showLeadForm ? "Please fill the form above..." : "Type your message..."}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && !showLeadForm && handleSend()}
                      disabled={showLeadForm}
                      className="flex-1 bg-secondary/50"
                    />
                    <Button
                      onClick={handleSend}
                      disabled={!input.trim() || showLeadForm || isStreaming}
                      className="btn-gold px-3 py-2"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">Powered by AI</span>
                    <a
                      href="https://wa.me/966550518532?text=Hello%2C%20I%20would%20like%20to%20speak%20with%20a%20consultant%20directly."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline flex items-center gap-1"
                    >
                      <MessageCircle className="h-3 w-3" />
                      Talk to Human
                    </a>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
