import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Download, Image, Globe } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">About This Website</h1>
          <p className="text-lg text-muted-foreground">
            Learn more about this personal portfolio and the resources available here.
          </p>
        </div>

        <Separator />

        <div className="space-y-8">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Globe className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>About This Website</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                Welcome to my personal portfolio website. This platform serves as a central hub
                for sharing my creative work, resources, and digital assets with the community.
              </p>
              <p>
                Built with modern web technologies and hosted on the Internet Computer blockchain,
                this website provides a fast, secure, and decentralized experience for accessing
                my content.
              </p>
              <p>
                Whether you're looking for useful downloads or beautiful wallpapers, you'll find
                everything organized and easy to access. All resources are carefully curated and
                regularly updated.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Download className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Downloads</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                The Downloads section features a collection of useful resources, tools, and files
                that I've created or curated. Each download includes a clear description and is
                hosted on reliable platforms for easy access.
              </p>
              <p>
                From brand assets to documentation, you'll find various types of content available
                for download. All files are checked for quality and relevance before being added
                to the collection.
              </p>
              <p>
                Simply click the download button on any item to access the resource in a new tab.
                Most downloads are available in multiple formats to suit different needs.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Image className="h-5 w-5 text-primary" />
                </div>
                <CardTitle>Wallpapers</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p>
                The Wallpapers gallery showcases a collection of high-resolution images designed
                for desktop and mobile backgrounds. Each wallpaper is crafted with attention to
                detail and aesthetic appeal.
              </p>
              <p>
                Browse through the gallery to find wallpapers that match your style. Click on any
                wallpaper to view it in full size and download it directly to your device. All
                wallpapers are provided in high resolution for the best visual quality.
              </p>
              <p>
                The collection is regularly updated with new designs, so check back often to
                discover fresh wallpapers for your screens.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

