import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { 
  Sparkles, 
  Zap, 
  MessageSquare, 
  Palette, 
  Moon, 
  Brain,
  ArrowRight 
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="flex flex-col items-center text-center space-y-8">
          <Badge variant="secondary" className="text-sm">
            Powered by Groq 🚀
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Meet <span className="text-primary">Hesa.AI</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
            Your intelligent AI assistant with lightning-fast responses. 
            Experience the future of conversational AI.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="text-lg">
              <Link href="/chat">
                Start Chatting
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg">
              <Link href="https://github.com/hesapradana/hesa-ai" target="_blank">
                View on GitHub
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Hesa.AI?
          </h2>
          <p className="text-muted-foreground text-lg">
            Built with modern technologies for the best experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <Zap className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Lightning Fast</CardTitle>
              <CardDescription>
                Powered by Groq for ultra-fast AI responses. Get answers in milliseconds.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Palette className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Beautiful Themes</CardTitle>
              <CardDescription>
                Choose from 6 stunning color themes: Vercel, Claude, Supabase, Twitter, Violet, and Sunset.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Moon className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Dark Mode</CardTitle>
              <CardDescription>
                Full support for light, dark, and system theme preferences.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Brain className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Smart AI</CardTitle>
              <CardDescription>
                Built with Vercel AI SDK supporting multiple advanced AI models.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <MessageSquare className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Real-time Streaming</CardTitle>
              <CardDescription>
                Watch responses appear in real-time with streaming capabilities.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <Sparkles className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Modern UI</CardTitle>
              <CardDescription>
                Beautiful interface built with Next.js 15, shadcn/ui, and Tailwind CSS.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="border-2">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                Start chatting with Hesa.AI now and experience the power of lightning-fast AI responses.
              </p>
              <Button asChild size="lg" className="text-lg">
                <Link href="/chat">
                  Launch Chat Interface
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4">
          <p className="text-center text-muted-foreground">
            Built with ❤️ using Next.js, Vercel AI SDK, and Groq
          </p>
        </div>
      </footer>
    </div>
  );
}
