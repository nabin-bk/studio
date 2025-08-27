import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const projects = [
  {
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce solution with features like product catalog, shopping cart, and secure payments.',
    image: 'https://picsum.photos/600/400?random=1',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    hint: 'online store',
  },
  {
    title: 'Project Management Tool',
    description: 'A collaborative tool to help teams organize tasks, track progress, and meet deadlines effectively.',
    image: 'https://picsum.photos/600/400?random=2',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    hint: 'dashboard app',
  },
  {
    title: 'Personal Blog',
    description: 'A lightweight and fast personal blog built with a headless CMS for easy content management.',
    image: 'https://picsum.photos/600/400?random=3',
    tags: ['Gatsby', 'Contentful', 'GraphQL'],
    hint: 'writing blog',
  },
  {
    title: 'AI Chat Application',
    description: 'An intelligent chatbot application using modern AI technologies to provide natural conversations.',
    image: 'https://picsum.photos/600/400?random=4',
    tags: ['Genkit', 'Next.js', 'Vercel'],
    hint: 'chat interface',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Projects</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are some of the projects I'm proud of. Each one is a testament to my passion for clean code and user-centric design.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 mt-12">
          {projects.map((project) => (
            <Card key={project.title} className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 duration-300">
              <CardHeader>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover"
                  data-ai-hint={project.hint}
                />
              </CardHeader>
              <CardContent>
                <CardTitle className="mb-2">{project.title}</CardTitle>
                <CardDescription className="mb-4">{project.description}</CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
