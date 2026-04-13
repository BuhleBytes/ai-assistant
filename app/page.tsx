import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Sparkles } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <img 
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Margin%20Logo-275KgEYWggMvdk8y0bFPOO9hVisLrc.jpg" 
          alt="Margin Logo" 
          className="h-20 mx-auto mb-8" 
        />
        <h1 className="text-4xl font-bold text-[#164959]">Welcome to Margin</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          Your AI-powered learning companion. Read, highlight, and engage with your textbooks like never before.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/login">
            <Button variant="outline" size="lg">
              Sign In
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="lg" className="bg-[#164959] hover:bg-[#164959]/90">
              Sign Up
            </Button>
          </Link>
        </div>
        <div className="pt-8">
          <Link href="/reader">
            <Button size="lg" className="gap-2 bg-[#32C6AD] hover:bg-[#32C6AD]/90">
              <BookOpen className="h-5 w-5" />
              Try the Reader
              <Sparkles className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
