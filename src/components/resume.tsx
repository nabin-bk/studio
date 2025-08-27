import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Link from 'next/link';

const experience = [
  {
    role: 'Senior Frontend Developer',
    company: 'Tech Solutions Inc.',
    period: '2020 - Present',
    description: 'Led the development of a large-scale e-commerce platform using Next.js. Mentored junior developers and improved code quality across the team.',
  },
  {
    role: 'Software Engineer',
    company: 'Innovate Co.',
    period: '2018 - 2020',
    description: 'Developed and maintained client-side applications with React and Redux. Collaborated with UI/UX designers to implement pixel-perfect designs.',
  },
];

const education = [
    {
        degree: 'Master of Science in Computer Science',
        institution: 'University of Technology',
        period: '2016 - 2018',
        description: 'Focused on artificial intelligence and machine learning. Published a paper on natural language processing.'
    },
    {
        degree: 'Bachelor of Science in Software Engineering',
        institution: 'State University',
        period: '2012 - 2016',
        description: 'Graduated with honors. Active member of the coding club and participated in several hackathons.'
    }
]

export default function Resume() {
  return (
    <section id="resume" className="w-full py-12 md:py-24 lg:py-32 bg-muted/40">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">My Resume</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A summary of my professional journey and academic background.
            </p>
          </div>
        </div>
        
        <div className="mx-auto grid max-w-5xl gap-12 pt-12 lg:grid-cols-2">
          <div className="space-y-8">
            <h3 className="text-2xl font-bold font-headline">Experience</h3>
            {experience.map((item, index) => (
                <div key={index} className="relative pl-8">
                    <div className="absolute left-0 top-1 h-full w-px bg-primary"></div>
                    <div className="absolute left-[-5px] top-1 h-3 w-3 rounded-full bg-primary"></div>
                    <p className="font-semibold text-lg">{item.role}</p>
                    <p className="text-sm text-muted-foreground">{item.company} | {item.period}</p>
                    <p className="mt-2 text-sm">{item.description}</p>
                </div>
            ))}
          </div>
          <div className="space-y-8">
             <h3 className="text-2xl font-bold font-headline">Education</h3>
             {education.map((item, index) => (
                <div key={index} className="relative pl-8">
                    <div className="absolute left-0 top-1 h-full w-px bg-primary"></div>
                    <div className="absolute left-[-5px] top-1 h-3 w-3 rounded-full bg-primary"></div>
                    <p className="font-semibold text-lg">{item.degree}</p>
                    <p className="text-sm text-muted-foreground">{item.institution} | {item.period}</p>
                    <p className="mt-2 text-sm">{item.description}</p>
                </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
            <Button asChild>
                <Link href="/placeholder-cv.pdf" target="_blank">
                    <Download className="mr-2 h-4 w-4" />
                    Download Full CV
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
