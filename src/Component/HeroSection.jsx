import { ArrowDown } from 'lucide-react'


export const HeroSection = () => {
    return (
        <section id='hero' className=" relative min-h-screen flex items-center justify-center flex-col text-center px-4">

            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold  tracking-tight">
                        <span className="opacity-0 animate-fade-in">Hi, I'm <span className="text-primary opacity-0 animate-fade-in-delay-1">Michael</span><span className="opacity-0 animate-fade-in-delay-2 text-gradient ml-2">Chidera</span></span>
                    </h1>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                        I create steller web experiences that blend creativity and technology.
                        specializing in front-end development, I craft responsive and visually
                         stunning websites that leave a lasting impression.
                        
                    </p>

                    <div className="opacity-0 animate-fade-in-delay-4 pt-4">
                        <a href="projects" className="cosmic-button">
                            View My Work
                        </a>
                    </div>

                </div>

            </div>
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center animate-bounce">
                        <span className='text-sm text-muted-foreground mb-2'>Scroll </span>
                        <ArrowDown className="w-5 h-5 text-primary " />

            </div>
            </section>

    )
}