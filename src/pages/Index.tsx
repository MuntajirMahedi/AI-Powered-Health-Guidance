import { MedicalWidget } from '@/components/widget/MedicalWidget';
import { Heart, Shield, Clock, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      
      {/* Hero Section */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/30 to-background" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative container mx-auto px-6 py-20 lg:py-32">
          
          {/* YOUR COMPANY LOGO */}
          <div className="mb-8">
            <img 
              src="/logo.png" 
              alt="DOT IT" 
              className="w-32 h-auto drop-shadow-md"
            />
          </div>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full text-sm font-medium text-accent-foreground mb-6">
              <Heart className="w-4 h-4" />
              <span>AI-Powered Health Guidance</span>
            </div>
            
            <h1 className="font-heading text-4xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Personal Health{' '}
              <span className="text-primary">Information Assistant</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-8 leading-relaxed">
              Get general health information and guidance based on your symptoms. 
              Our AI assistant helps you understand your concerns and know when to seek professional care.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="medical" size="xl" className="group">
                Try the Widget
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button variant="outline" size="xl">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our widget guides you through a simple process to provide helpful health information
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: FileText,
                title: 'Share Your Details',
                description: 'Provide basic information about yourself and your health concern',
              },
              {
                icon: CheckCircle,
                title: 'Answer Questions',
                description: 'Respond to tailored follow-up questions about your symptoms',
              },
              {
                icon: Shield,
                title: 'Get Guidance',
                description: 'Receive a personalized health information summary',
              },
              {
                icon: Clock,
                title: 'Know When to Act',
                description: 'Understand when to seek professional medical care',
              },
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="w-14 h-14 bg-accent rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground" />
                </div>

                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {feature.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-16 bg-warning-bg/50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-12 h-12 text-warning-text mx-auto mb-4" />
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
              Important Notice
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              This tool provides general health information only and is not a substitute for professional medical advice, 
              diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with 
              any questions you may have regarding a medical condition. In case of emergency, contact local emergency services immediately.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-10 lg:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRoLTJ2LTRoMnY0em0wLTZ2LTRoLTJ2NGgyem0tNiAwdi00aC0ydjRoMnptMCA2aC0ydi00aDJ2NHptLTYtNnYtNGgtMnY0aDJ6bTAgNmgtMnYtNGgydjR6Ii8+PC9nPjwvZz48L3N2Zz4=')]" />

            <div className="relative z-10">
              <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
                Click the chat button in the bottom right corner to try our health information assistant
              </p>

              <div className="inline-flex items-center gap-3 bg-primary-foreground/10 backdrop-blur-sm rounded-full px-6 py-3 text-primary-foreground">
                <div className="w-3 h-3 bg-step-complete rounded-full animate-pulse" />
                <span className="font-medium">Widget is ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 text-center">
          
          <p className="text-sm text-muted-foreground mb-2">
            © 2024 Health Assistant Widget. For educational purposes only. Not medical advice.
          </p>

          {/* DEVELOPED BY DOT IT */}
          <p className="text-sm text-foreground font-semibold">
            Developed by <span className="text-primary">DOT IT Services</span>
          </p>

        </div>
      </footer>

      {/* The Widget */}
      <MedicalWidget />
    </div>
  );
};

export default Index;
