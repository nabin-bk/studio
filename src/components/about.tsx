import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Firebase',
  'Google Cloud',
  'Tailwind CSS',
  'HTML5 & CSS3',
  'Git & GitHub',
];

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">About Me</h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            I am a passionate software developer with a knack for creating dynamic and intuitive user interfaces. With a strong foundation in modern web technologies, I specialize in building robust and scalable applications. My journey in tech is driven by a constant desire to learn, innovate, and solve complex problems.
          </p>
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-tight font-headline">My Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="default">{skill}</Badge>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-center">
            <Image
                src="https://picsum.photos/500/500"
                width={400}
                height={400}
                alt="About Me"
                className="rounded-full object-cover"
                data-ai-hint="portrait person"
            />
        </div>
      </div>
    </section>
  );
}
