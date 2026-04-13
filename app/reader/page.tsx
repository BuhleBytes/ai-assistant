"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import {
  X,
  ChevronLeft,
  ChevronRight,
  Menu,
  Bookmark,
  FileText,
  Search,
  ZoomIn,
  ZoomOut,
  Pencil,
  Maximize2,
  Shield,
  Clock,
  Sparkles,
  Send,
  MessageSquare,
  Lightbulb,
  BookOpen,
  HelpCircle,
  Trash2,
} from "lucide-react"
import Link from "next/link"

const chapters = [
  { id: 1, title: "Limits and Continuity", pages: "1-45" },
  { id: 2, title: "Differentiation", pages: "46-98", current: true },
  { id: 3, title: "Integration Techniques", pages: "99-156" },
  { id: 4, title: "Multivariable Calculus", pages: "157-234" },
  { id: 5, title: "Vector Analysis", pages: "235-312" },
  { id: 6, title: "Differential Equations", pages: "313-378" },
  { id: 7, title: "Series and Sequences", pages: "379-425" },
]

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  highlightedText?: string
}

export default function ReaderPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(100)
  const [selectedText, setSelectedText] = useState("")
  const [aiPanelOpen, setAiPanelOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [selectionPosition, setSelectionPosition] = useState<{ x: number; y: number } | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const totalPages = 456

  // Handle text selection
  useEffect(() => {
    const handleMouseUp = () => {
      const selection = window.getSelection()
      const text = selection?.toString().trim()
      
      if (text && text.length > 0 && contentRef.current?.contains(selection?.anchorNode || null)) {
        setSelectedText(text)
        
        // Get selection position for popup
        const range = selection?.getRangeAt(0)
        const rect = range?.getBoundingClientRect()
        if (rect) {
          setSelectionPosition({
            x: rect.left + rect.width / 2,
            y: rect.top - 10,
          })
        }
      } else {
        // Only clear if clicking outside content area
        if (!contentRef.current?.contains(document.activeElement)) {
          setSelectionPosition(null)
        }
      }
    }

    document.addEventListener("mouseup", handleMouseUp)
    return () => document.removeEventListener("mouseup", handleMouseUp)
  }, [])

  // Scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleAskAI = (quickPrompt?: string) => {
    if (!selectedText) return
    
    setAiPanelOpen(true)
    setSelectionPosition(null)
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: quickPrompt || `Help me understand this: "${selectedText}"`,
      highlightedText: selectedText,
    }
    
    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAIResponse(selectedText, quickPrompt),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const handleSendMessage = () => {
    if (!inputValue.trim()) return
    
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
    }
    
    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)
    
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "That's a great follow-up question! The derivative concept you're studying is fundamental to understanding rates of change. The limit definition f'(a) = lim(h→0) [f(a+h) - f(a)] / h captures the instantaneous rate of change by taking the limit of the average rate of change as the interval approaches zero. This is what distinguishes calculus from algebra - we can now find exact rates at specific points.",
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsLoading(false)
    }, 1500)
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Top Header */}
      <header className="flex h-14 items-center justify-between border-b bg-[#164959] px-4 text-white">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <X className="h-5 w-5" />
            <span className="text-sm font-medium">Close Reader</span>
          </Link>
          <div className="hidden md:block">
            <h1 className="font-semibold">Advanced Calculus: Theory and Applications</h1>
            <p className="text-xs text-white/70">Prof. Sarah Johnson, PhD - University of Cape Town</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="icon-sm" className="text-white hover:bg-white/10">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-1 rounded bg-white/10 px-2 py-1">
              <Input
                type="number"
                value={currentPage}
                onChange={(e) => setCurrentPage(Number(e.target.value))}
                className="h-6 w-12 border-0 bg-transparent p-0 text-center text-white"
              />
              <span className="text-sm text-white/70">of {totalPages}</span>
            </div>
            <Button variant="ghost" size="icon-sm" className="text-white hover:bg-white/10">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="hidden items-center gap-2 lg:flex">
            <span className="text-sm text-white/70">Reading Progress</span>
            <div className="h-2 w-24 rounded-full bg-white/20">
              <div className="h-full w-[0%] rounded-full bg-[#32C6AD]" />
            </div>
            <span className="text-xs text-white/70">0% Complete</span>
          </div>
          
          <Badge className="bg-[#32C6AD] text-white hover:bg-[#32C6AD]/90">
            <Shield className="mr-1 h-3 w-3" />
            Verified
          </Badge>
        </div>
      </header>

      {/* Secondary Toolbar */}
      <div className="flex h-12 items-center justify-between border-b bg-[#164959]/5 px-4">
        <div className="flex items-center gap-1">
          <Button
            variant={sidebarOpen ? "secondary" : "ghost"}
            size="icon-sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={sidebarOpen ? "bg-[#164959] text-white hover:bg-[#164959]/90" : ""}
          >
            <Menu className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Bookmark className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <FileText className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Search className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon-sm" onClick={() => setZoom(Math.max(50, zoom - 10))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="w-12 text-center text-sm text-muted-foreground">{zoom}%</span>
          <Button variant="ghost" size="icon-sm" onClick={() => setZoom(Math.min(200, zoom + 10))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <div className="mx-2 h-6 w-px bg-border" />
          <Button variant="ghost" size="icon-sm">
            <Bookmark className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon-sm">
            <Pencil className="h-4 w-4" />
          </Button>
          <div className="hidden w-48 md:block">
            <Input placeholder="Search in book..." className="h-8 text-sm" />
          </div>
          <Button variant="ghost" size="icon-sm">
            <Maximize2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Table of Contents */}
        {sidebarOpen && (
          <aside className="w-64 shrink-0 border-r bg-muted/30">
            <div className="p-4">
              <h2 className="font-semibold text-[#164959]">Table of Contents</h2>
              <p className="text-sm text-muted-foreground">8 chapters - 456 pages</p>
            </div>
            <ScrollArea className="h-[calc(100vh-180px)]">
              <nav className="space-y-1 p-2">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    className={`w-full rounded-lg p-3 text-left transition-colors ${
                      chapter.current
                        ? "bg-[#164959]/10 border-l-4 border-[#32C6AD]"
                        : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium ${
                          chapter.current
                            ? "bg-[#32C6AD] text-white"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {chapter.id}
                      </span>
                      <div>
                        <p className={`text-sm font-medium ${chapter.current ? "text-[#164959]" : ""}`}>
                          {chapter.title}
                        </p>
                        <p className="text-xs text-muted-foreground">Pages {chapter.pages}</p>
                      </div>
                      {chapter.current && (
                        <Badge className="ml-auto bg-[#32C6AD] text-xs text-white">Current</Badge>
                      )}
                    </div>
                  </button>
                ))}
              </nav>
            </ScrollArea>
          </aside>
        )}

        {/* Main Reading Area */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {/* Chapter Header */}
          <div className="flex items-center justify-between border-b bg-white px-6 py-3">
            <div>
              <h2 className="text-lg font-semibold text-[#164959]">Chapter 2: Differentiation</h2>
              <p className="text-sm text-muted-foreground">Page 1 of 456</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-[#32C6AD] text-[#32C6AD]">
                <Shield className="mr-1 h-3 w-3" />
                Secure Reading
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Est. 15 min remaining
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className="relative flex-1 overflow-auto bg-muted/20 p-6">
            <div
              ref={contentRef}
              className="mx-auto max-w-3xl rounded-lg bg-white p-8 shadow-sm"
              style={{ fontSize: `${zoom}%` }}
            >
              <h1 className="mb-2 text-center text-2xl font-bold text-[#164959]">
                Chapter 2: Differentiation
              </h1>
              <p className="mb-8 text-center text-muted-foreground">
                Understanding Derivatives and Their Applications
              </p>

              <section className="space-y-4">
                <h2 className="text-xl font-semibold text-[#164959]">2.1 Introduction to Derivatives</h2>
                <p className="leading-relaxed text-foreground">
                  The derivative of a function represents the rate of change of that function with respect to its variable. This fundamental concept in calculus has numerous applications in mathematics, physics, engineering, and many other fields.
                </p>

                <div className="my-6 rounded-lg border-l-4 border-[#32C6AD] bg-[#32C6AD]/5 p-4">
                  <h3 className="mb-2 font-semibold text-[#164959]">Definition 2.1</h3>
                  <p className="mb-3 text-sm">
                    The derivative of a function f(x) at a point x = a is defined as:
                  </p>
                  <div className="rounded bg-white p-3 font-mono text-center">
                    {"f'(a) = lim"}
                    <sub>h→0</sub>
                    {" [f(a+h) - f(a)] / h"}
                  </div>
                </div>

                <p className="leading-relaxed text-foreground">
                  This limit, when it exists, gives us the instantaneous rate of change of the function at the point x = a. Geometrically, this represents the slope of the tangent line to the curve y = f(x) at the point (a, f(a)).
                </p>

                <h3 className="mt-6 text-lg font-semibold text-[#164959]">2.1.1 Geometric Interpretation</h3>
                <p className="leading-relaxed text-foreground">
                  Consider a function f(x) and two points on its graph: (a, f(a)) and (a+h, f(a+h)). The slope of the secant line connecting these two points is:
                </p>

                <div className="my-4 rounded bg-muted/50 p-3 font-mono text-center">
                  m<sub>sec</sub> = [f(a+h) - f(a)] / h
                </div>

                <p className="leading-relaxed text-foreground">
                  As h approaches 0, this secant line approaches the tangent line, and the slope approaches the derivative {"f'(a)"}.
                </p>
              </section>

              <p className="mt-8 text-center text-sm text-muted-foreground">Page 1</p>
            </div>

            {/* Selection Popup */}
            {selectionPosition && selectedText && (
              <div
                className="fixed z-50 flex items-center gap-1 rounded-lg border bg-white p-1 shadow-lg"
                style={{
                  left: selectionPosition.x,
                  top: selectionPosition.y,
                  transform: "translate(-50%, -100%)",
                }}
              >
                <Button
                  size="sm"
                  className="gap-1 bg-[#164959] text-white hover:bg-[#164959]/90"
                  onClick={() => handleAskAI()}
                >
                  <Sparkles className="h-3 w-3" />
                  Ask AI
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-1"
                  onClick={() => handleAskAI("Explain this concept in simpler terms:")}
                >
                  <Lightbulb className="h-3 w-3" />
                  Simplify
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-1"
                  onClick={() => handleAskAI("Give me an example of:")}
                >
                  <BookOpen className="h-3 w-3" />
                  Example
                </Button>
              </div>
            )}
          </div>

          {/* Page Navigation */}
          <div className="flex items-center justify-center gap-4 border-t bg-white p-4">
            <Button variant="outline" className="gap-2">
              <ChevronLeft className="h-4 w-4" />
              Previous Page
            </Button>
            <Button className="gap-2 bg-[#164959] text-white hover:bg-[#164959]/90">
              Next Page
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </main>

        {/* AI Assistant Panel */}
        {aiPanelOpen && (
          <aside className="flex w-96 shrink-0 flex-col border-l bg-white overflow-hidden">
            {/* AI Header */}
            <div className="flex-shrink-0 flex items-center justify-between border-b bg-[#164959] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#32C6AD]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="font-semibold">Margin AI Assistant</h3>
                  <p className="text-xs text-white/70">Here to help you learn</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-white hover:bg-white/10"
                  onClick={clearChat}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="text-white hover:bg-white/10"
                  onClick={() => setAiPanelOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex-shrink-0 flex gap-2 border-b p-3">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 gap-1 text-xs"
                onClick={() => {
                  setInputValue("Summarize this chapter")
                  handleSendMessage()
                }}
              >
                <BookOpen className="h-3 w-3" />
                Summarize
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 gap-1 text-xs"
                onClick={() => {
                  setInputValue("Quiz me on this material")
                  handleSendMessage()
                }}
              >
                <HelpCircle className="h-3 w-3" />
                Quiz Me
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 min-h-0 overflow-hidden">
              <ScrollArea className="h-full">
                <div className="p-4">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#164959]/10">
                    <MessageSquare className="h-8 w-8 text-[#164959]" />
                  </div>
                  <h4 className="mb-2 font-semibold text-[#164959]">Start a Conversation</h4>
                  <p className="text-sm text-muted-foreground">
                    Highlight any text in the textbook to ask questions, get explanations, or explore concepts deeper.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-lg p-3 ${
                          message.role === "user"
                            ? "bg-[#164959] text-white"
                            : "bg-muted"
                        }`}
                      >
                        {message.highlightedText && (
                          <div className="mb-2 rounded border-l-2 border-[#32C6AD] bg-white/10 p-2 text-xs italic">
                            &ldquo;{message.highlightedText.substring(0, 100)}
                            {message.highlightedText.length > 100 ? "..." : ""}&rdquo;
                          </div>
                        )}
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="rounded-lg bg-muted p-3">
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-2 animate-bounce rounded-full bg-[#32C6AD]" />
                          <div className="h-2 w-2 animate-bounce rounded-full bg-[#32C6AD] [animation-delay:0.1s]" />
                          <div className="h-2 w-2 animate-bounce rounded-full bg-[#32C6AD] [animation-delay:0.2s]" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
                </div>
              </ScrollArea>
            </div>

            {/* Input Area */}
            <div className="flex-shrink-0 border-t p-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask a question..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  size="icon"
                  className="bg-[#164959] text-white hover:bg-[#164959]/90"
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="mt-2 text-center text-xs text-muted-foreground">
                Powered by Margin AI - Your learning companion
              </p>
            </div>
          </aside>
        )}

        {/* AI Toggle Button (when panel is closed) */}
        {!aiPanelOpen && (
          <Button
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-[#164959] shadow-lg hover:bg-[#164959]/90"
            onClick={() => setAiPanelOpen(true)}
          >
            <Sparkles className="h-6 w-6 text-white" />
          </Button>
        )}
      </div>
    </div>
  )
}

function generateAIResponse(text: string, prompt?: string): string {
  if (prompt?.includes("simpler")) {
    return `Let me break this down in simpler terms:\n\nThe text you highlighted is talking about ${text.substring(0, 50)}... In essence, this concept means that we're measuring how fast something changes. Think of it like measuring speed - if you're in a car, the speedometer shows how fast your position is changing. That's exactly what a derivative does for any mathematical function!`
  }
  
  if (prompt?.includes("example")) {
    return `Here's a practical example:\n\nIf we have a function f(x) = x², the derivative f'(x) = 2x tells us the rate of change at any point. At x = 3, the derivative is 2(3) = 6, meaning the function is increasing at a rate of 6 units per unit change in x at that point.\n\nReal-world application: If x² represents the distance a ball travels over time, the derivative tells us its velocity at any moment.`
  }
  
  return `Great question about "${text.substring(0, 50)}${text.length > 50 ? "..." : ""}"!\n\nThis concept is fundamental to understanding calculus. The derivative measures instantaneous rate of change - it tells us exactly how fast a quantity is changing at any specific moment.\n\nThe key insight is that we use limits to get an exact value rather than an approximation. By letting h approach 0, we're essentially zooming in infinitely close to a single point on the curve.\n\nWould you like me to explain any specific part in more detail or provide practice problems?`
}
