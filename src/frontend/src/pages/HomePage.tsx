import { Link } from '@tanstack/react-router';
import { Download, Image, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="container py-16 md:py-24">
          <div className="relative z-10 mx-auto max-w-4xl text-center space-y-6">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Welcome to My Portfolio
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl">
              Explore my collection of downloads, wallpapers, and creative resources.
              Everything you need in one place.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link to="/downloads">
                <Button size="lg" className="gap-2">
                  <Download className="h-5 w-5" />
                  Browse Downloads
                </Button>
              </Link>
              <Link to="/wallpapers">
                <Button size="lg" variant="outline" className="gap-2">
                  <Image className="h-5 w-5" />
                  View Wallpapers
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Hero Image */}
        <div className="container pb-12">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-lg shadow-soft">
            <img
              src="/assets/generated/home-hero.dim_1600x600.png"
              alt="Portfolio hero banner"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Download className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Downloads</h3>
              <p className="text-muted-foreground">
                Access a curated collection of resources, tools, and files ready for download.
              </p>
              <Link to="/downloads">
                <Button variant="link" className="px-0">
                  Explore Downloads →
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Image className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Wallpapers</h3>
              <p className="text-muted-foreground">
                Beautiful high-resolution wallpapers for your desktop and mobile devices.
              </p>
              <Link to="/wallpapers">
                <Button variant="link" className="px-0">
                  View Gallery →
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary/50 transition-colors">
            <CardContent className="pt-6 space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Info className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">About</h3>
              <p className="text-muted-foreground">
                Learn more about this website and the resources available here.
              </p>
              <Link to="/about">
                <Button variant="link" className="px-0">
                  Read More →
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

