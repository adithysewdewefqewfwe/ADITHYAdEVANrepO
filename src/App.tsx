import { useState, useEffect } from 'react';
import { 
  Moon, 
  Sun, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Code2, 
  Database, 
  Cloud, 
  Zap, 
  Wrench, 
  Briefcase,
  GraduationCap,
  Award,
  Send,
  Linkedin,
  Github,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const skillsData = {
    Programming: [
      { name: 'Python', icon: <Code2 className="w-4 h-4" /> },
      { name: 'R', icon: <Code2 className="w-4 h-4" /> },
      { name: 'SQL', icon: <Database className="w-4 h-4" /> },
      { name: 'C#', icon: <Code2 className="w-4 h-4" /> },
      { name: 'Java', icon: <Code2 className="w-4 h-4" /> },
    ],
    'Data & Analytics': [
      { name: 'Power BI', icon: <Database className="w-4 h-4" /> },
      { name: 'Tableau', icon: <Database className="w-4 h-4" /> },
      { name: 'Snowflake', icon: <Cloud className="w-4 h-4" /> },
      { name: 'Denodo', icon: <Database className="w-4 h-4" /> },
      { name: 'PySpark', icon: <Zap className="w-4 h-4" /> },
    ],
    'Cloud & Platform': [
      { name: 'Azure', icon: <Cloud className="w-4 h-4" /> },
      { name: 'Microsoft Fabric', icon: <Cloud className="w-4 h-4" /> },
      { name: 'Delta Lake', icon: <Database className="w-4 h-4" /> },
    ],
    'Power Platform': [
      { name: 'Power Apps', icon: <Zap className="w-4 h-4" /> },
      { name: 'Power Automate', icon: <Zap className="w-4 h-4" /> },
    ],
    'Tools': [
      { name: 'Jira', icon: <Wrench className="w-4 h-4" /> },
      { name: 'ServiceNow', icon: <Wrench className="w-4 h-4" /> },
      { name: 'Confluence', icon: <Wrench className="w-4 h-4" /> },
      { name: 'Signavio', icon: <Wrench className="w-4 h-4" /> },
    ],
    'Business Analysis': [
      { name: 'Requirements Gathering', icon: <Briefcase className="w-4 h-4" /> },
      { name: 'Process Mapping', icon: <Briefcase className="w-4 h-4" /> },
      { name: 'Technical Documentation', icon: <Briefcase className="w-4 h-4" /> },
      { name: 'Change Management', icon: <Briefcase className="w-4 h-4" /> },
    ],
  };

  const experienceData = [
    {
      title: 'Business Intelligence Specialist',
      company: 'Glencore Technology',
      period: 'Nov 2025 – Present',
      description: 'Leading BI initiatives and data analytics projects for enterprise systems.',
    },
    {
      title: 'Business Intelligence Developer',
      company: 'Effectus Digital',
      period: 'Jun 2025 – Oct 2025',
      description: 'Developed BI solutions and dashboards for diverse client requirements.',
    },
    {
      title: 'Data and Business Insights Analyst',
      company: 'Hastings Deering',
      period: 'Feb 2024 – Mar 2025',
      description: 'Delivered actionable business insights through advanced analytics and reporting.',
    },
    {
      title: 'IT & AV Support Analyst',
      company: 'Corporate Technology Services',
      period: 'Oct 2023 – Jun 2024',
      description: 'Provided technical support and managed AV systems for corporate clients.',
    },
    {
      title: 'Actuarial Analyst',
      company: 'K.A. Pandit Consultants',
      period: 'Jun 2022 – Nov 2022',
      description: 'Performed actuarial analysis and risk assessment for insurance clients.',
    },
    {
      title: 'Audit Analyst',
      company: 'S&A Chartered Accountants',
      period: 'Jun 2021 – Dec 2021',
      description: 'Conducted financial audits and compliance reviews.',
    },
  ];

  const educationData = [
    {
      degree: 'Master of Data Analytics',
      institution: 'QUT Brisbane',
      period: 'Feb 2023 – Nov 2024',
    },
    {
      degree: 'Bachelor of Science in Mathematics',
      institution: 'Sri Sathya Sai Institute of Higher Learning, India',
      period: 'Jun 2019 – Jun 2022',
    },
  ];

  const certifications = [
    'Microsoft Power BI',
    'Snowflake Data Engineer',
    'IFoA Actuarial Papers (CS1, CS2, CM1, CB1)',
    'Insights X Graduate Program (Hastings Deering)',
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-background/90 backdrop-blur-md shadow-sm' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <span className="text-xl font-bold text-navy dark:text-white">
                AD<span className="text-gold">.</span>
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {['About', 'Skills', 'Experience', 'Education', 'Certifications', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-sm font-medium text-foreground/80 hover:text-gold transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Toggle theme"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-gold" />
                ) : (
                  <Moon className="w-5 h-5 text-navy" />
                )}
              </button>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t">
            <div className="px-4 py-4 space-y-2">
              {['About', 'Skills', 'Experience', 'Education', 'Certifications', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 text-sm font-medium hover:bg-muted rounded-lg transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy/5 via-transparent to-gold/5 dark:from-navy/20 dark:to-gold/10" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-navy/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <p className="text-gold font-medium mb-4 tracking-wide uppercase text-sm">
              Welcome to my portfolio
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-navy dark:text-white mb-6">
              Adithya <span className="text-gradient">Devan</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl text-foreground/80 mb-6 font-light">
              Business Intelligence Specialist &<br className="hidden sm:block" /> Data Analytics Professional
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg mb-10">
              Transforming complex data into actionable insights. Specializing in Azure, Snowflake, 
              Power BI, and enterprise analytics solutions based in Brisbane, Australia.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-navy hover:bg-navy-light text-white dark:bg-gold dark:hover:bg-gold-light dark:text-navy font-semibold px-8 animate-pulse-glow"
              >
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => scrollToSection('contact')}
                className="border-navy text-navy hover:bg-navy/10 dark:border-gold dark:text-gold dark:hover:bg-gold/10"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Me
              </Button>
            </div>
          </div>
          
          <div className="mt-16 flex items-center justify-center space-x-6">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-gold/20 transition-colors"
            >
              <Linkedin className="w-5 h-5 text-foreground" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-muted hover:bg-gold/20 transition-colors"
            >
              <Github className="w-5 h-5 text-foreground" />
            </a>
            <a 
              href="mailto:adithyadevanvelloor@gmail.com"
              className="p-3 rounded-full bg-muted hover:bg-gold/20 transition-colors"
            >
              <Mail className="w-5 h-5 text-foreground" />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-up">
              <Badge variant="secondary" className="mb-4 text-gold border-gold/30">
                About Me
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white mb-6">
                Driving Business Decisions Through <span className="text-gradient">Data Excellence</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Results-driven BI and Data Analytics professional with experience across Azure, Snowflake, 
                Power BI, PySpark, and Power Platform. My background spans actuarial analysis, supply chain BI, 
                and enterprise system migrations in Brisbane, Australia.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                I specialize in transforming complex datasets into actionable insights that drive strategic 
                business decisions. With a strong foundation in both technical analytics and business acumen, 
                I bridge the gap between data and decision-making.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-gold" />
                  Brisbane, Australia
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 text-gold" />
                  adithyadevanvelloor@gmail.com
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-gold" />
                  +61 0480426656
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-navy/20 rounded-2xl transform rotate-3" />
              <Card className="relative glass-card p-8 hover-lift">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold mb-1">3+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold mb-1">6</div>
                    <div className="text-sm text-muted-foreground">Companies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold mb-1">15+</div>
                    <div className="text-sm text-muted-foreground">Technologies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold mb-1">4+</div>
                    <div className="text-sm text-muted-foreground">Certifications</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-32 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-gold border-gold/30">
              Skills
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">
              Technical <span className="text-gradient">Expertise</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skillsData).map(([category, skills], index) => (
              <Card 
                key={category} 
                className="glass-card hover-lift overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-navy dark:text-white mb-4 flex items-center gap-2">
                    {skills[0]?.icon}
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <Badge 
                        key={skill.name}
                        variant="secondary"
                        className="bg-background/80 hover:bg-gold/20 transition-colors cursor-default"
                      >
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-gold border-gold/30">
              Experience
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">
              Professional <span className="text-gradient">Journey</span>
            </h2>
          </div>
          
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/50 to-transparent" />
            
            {experienceData.map((job, index) => (
              <div 
                key={index} 
                className={`relative flex items-start mb-12 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="hidden md:block w-1/2" />
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-gold rounded-full transform -translate-x-1/2 mt-2 ring-4 ring-background" />
                <div className={`pl-12 md:pl-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                }`}>
                  <Card className="glass-card hover-lift inline-block w-full md:w-auto">
                    <CardContent className="p-6">
                      <span className="text-sm text-gold font-medium">{job.period}</span>
                      <h3 className="text-lg font-semibold text-navy dark:text-white mt-1">
                        {job.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-2">{job.company}</p>
                      <p className="text-muted-foreground text-sm">{job.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 md:py-32 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-gold border-gold/30">
              Education
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">
              Academic <span className="text-gradient">Background</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {educationData.map((edu, index) => (
              <Card key={index} className="glass-card hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-gold/10">
                      <GraduationCap className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-navy dark:text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-muted-foreground">{edu.institution}</p>
                      <span className="text-sm text-gold">{edu.period}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-gold border-gold/30">
              Certifications
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">
              Professional <span className="text-gradient">Credentials</span>
            </h2>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <Card 
                key={index} 
                className="glass-card hover-lift cursor-default"
              >
                <CardContent className="p-4 flex items-center gap-3">
                  <Award className="w-5 h-5 text-gold flex-shrink-0" />
                  <span className="text-sm font-medium text-navy dark:text-white">{cert}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-gold border-gold/30">
              Contact
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-navy dark:text-white">
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              I'm always open to discussing new opportunities, projects, or just having a chat about data and analytics.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <h3 className="text-xl font-semibold text-navy dark:text-white mb-6">
                Get in Touch
              </h3>
              <div className="space-y-4">
                <Card className="glass-card">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-3 rounded-full bg-gold/10">
                      <Mail className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a 
                        href="mailto:adithyadevanvelloor@gmail.com"
                        className="text-navy dark:text-white hover:text-gold transition-colors"
                      >
                        adithyadevanvelloor@gmail.com
                      </a>
                    </div>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-3 rounded-full bg-gold/10">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <a 
                        href="tel:+610480426656"
                        className="text-navy dark:text-white hover:text-gold transition-colors"
                      >
                        +61 0480426656
                      </a>
                    </div>
                  </CardContent>
                </Card>
                <Card className="glass-card">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="p-3 rounded-full bg-gold/10">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="text-navy dark:text-white">Brisbane, Australia</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-navy dark:text-white mb-6">
                Send a Message
              </h3>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Input 
                      placeholder="Your Name" 
                      className="bg-background/80 border-border"
                    />
                  </div>
                  <div>
                    <Input 
                      type="email"
                      placeholder="Your Email" 
                      className="bg-background/80 border-border"
                    />
                  </div>
                </div>
                <div>
                  <Input 
                    placeholder="Subject" 
                    className="bg-background/80 border-border"
                  />
                </div>
                <div>
                  <Textarea 
                    placeholder="Your Message" 
                    rows={4}
                    className="bg-background/80 border-border resize-none"
                  />
                </div>
                <Button 
                  type="submit"
                  className="w-full bg-navy hover:bg-navy-light text-white dark:bg-gold dark:hover:bg-gold-light dark:text-navy font-semibold"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-navy dark:text-white">
                AD<span className="text-gold">.</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              © {new Date().getFullYear()} Adithya Devan. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-gold transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-gold transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="mailto:adithyadevanvelloor@gmail.com"
                className="text-muted-foreground hover:text-gold transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
