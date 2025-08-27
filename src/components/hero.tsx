import { AiIntroGenerator } from './ai-intro-generator';

export default function Hero() {
  return (
    <section id="home" className="w-full py-20 md:py-32 lg:py-40">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
                Hi, I'm a Developer
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                I build beautiful, responsive, and highly performant web applications. Explore my work and let's create something amazing together.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <AiIntroGenerator />
          </div>
        </div>
      </div>
    </section>
  );
}
