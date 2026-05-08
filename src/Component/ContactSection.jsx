import { Mail, MapPin, Phone,  X, Share2, Camera, Briefcase, Send } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"
import React from "react"




export const ContactSection = () => {


    const {toast} = useToast();
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        setTimeout(() => {
            toast({
                title: "Message Sent!",
                description: "I'll get back to you as soon as possible."
            })
            setIsSubmitting(false);
        },1500);


    };

    return (
        <section id="contact"
        className="py-24 px-4 relative bg-secondary/30">
            <div className="container max-auto max-w-5xl">
            <h2 className="text-3xl md:4xl font-bold mb-4 text-center "> Get In <span className="text-primary">Touch</span></h2>
          <p className="text-center text-muted mb-12 max-w-3xl max-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. 
            Feel free to reach out through the form below. 
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6 justify-center">
                    <div className="flex items-start space-x-4">
                        <div className=" p-3 rounded-full bg-primary/10">
                        <Mail  className="text-primary h-6 w-6"/>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium">Email</h4>
                            <a href="mailto:michaelmoon300@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                michaelmoon300@gmail.com
                            </a>
                            </div>
                </div>


                 <div className="flex items-start space-x-4">
                        <div className=" p-3 rounded-full bg-primary/10">
                        <Phone  className="text-primary h-6 w-6"/>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium">Phone</h4>
                            <a href="tel:+639497794569" className="text-muted-foreground hover:text-primary transition-colors">
                                +639497794569
                            </a>
                            </div>
                </div>



                 <div className="flex items-start space-x-4">
                        <div className=" p-3 rounded-full bg-primary/10">
                        <MapPin  className="text-primary h-6 w-6"/>
                        </div>
                        <div>
                            <h4 className="text-lg font-medium">Address</h4>
                            <p className="text-muted-foreground">
                                123 Main Street, City, Country
                            </p>
                        </div>
                </div>



                </div>

                <div className="pt-8 ">
                    <h4 className="font-medium mb-4">Connect With Me </h4>
                    <div className="flex space-x-4 justify-center ">
                        <a href="#" target="blank">
                            <Briefcase  />
                        </a>

                         <a href="#" target="blank">
                            <X  />
                        </a>

                         <a href="#" target="blank">
                            <Share2  />
                        </a>

                         <a href="#" target="blank">
                            <Camera  />
                        </a>
                    </div>
                </div>

            </div>

            <div className="bg-card p-8 rounded-lg shadow-xs" onSubmit={handleSubmit}>
                <h3 className="text-2xl font-semibold mb-6 ">Send a Message</h3>
                <form className="space-y-6">
                    <div>
                        <label  htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                        <input type="text" id="name" name="name" required className=
                        "bg-background border w-full border-input focus:ring-primary focus:ring-2 focus:outline-hidden py-3 px-4 rounded-md"
                       placeholder="Michael Chidera...."
                       />
                    </div>

                        <div>
                        <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                        <input type="email" id="email" name="email" required className=
                        "bg-background border w-full border-input focus:ring-primary focus:ring-2 focus:outline-hidden py-3 px-4 rounded-md"
                       placeholder="example@email.com"
                       />
                       </div>


                        <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">Your Message</label>
                        <textarea id="message" name="message" required className=
                        "bg-background border w-full border-input focus:ring-primary focus:ring-2 focus:outline-hidden py-3 px-4 rounded-md"
                       placeholder="Type your message here..."
                       />
                    </div>
                    <button type="submit" disabled={isSubmitting} className={cn("cosmic-button w-full flex itemscenter justify-center gap-2",

                    )}>
                          {isSubmitting ? "Sending..." : "Send Message"}
                        <Send size={16} />
                    </button>
                </form>
            </div>
          </div>
          
            </div>
        </section>
    )
}