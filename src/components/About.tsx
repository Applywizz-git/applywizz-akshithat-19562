import { motion } from 'framer-motion';
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Code2, Cloud, Shield, Database, GitBranch, Gauge } from 'lucide-react';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const highlights = [
    {
      icon: Database,
      title: 'Payment Services',
      description: 'ISO 20022 compliance for millions of daily transactions',
    },
    {
      icon: GitBranch,
      title: 'Event-Driven',
      description: 'Kafka pipelines reducing processing latency by 18%',
    },
    {
      icon: Shield,
      title: 'Secure Banking',
      description: 'OAuth 2.0 & JWT enforced financial data exchanges',
    },
    {
      icon: Gauge,
      title: 'Workflow Automation',
      description: '35% reduction in manual validation effort using Python',
    },
    {
      icon: Code2,
      title: 'Metadata Accuracy',
      description: '22% improvement through LLM-assisted validation',
    },
    {
      icon: Cloud,
      title: 'Cloud Scaling',
      description: 'High-availability services on AWS and GCP',
    },
  ];

  return (
    <section id="about" className="py-10 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            data-aos="fade-right"
            className="space-y-6"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              Software Engineer with <span className="text-accent font-semibold">3+ years of experience</span> building backend microservices 
              and distributed enterprise applications using Java, Spring Boot, Python, and AWS.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I have a proven track rate of developing <span className="text-primary font-semibold">ISO 20022-compliant payment services</span> 
              supporting millions of transactions daily and building distributed document ingestion workflows with LLM-assisted validation.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My expertise lies in <span className="text-accent font-semibold">event-driven architectures</span>, 
              utilizing Kafka and RabbitMQ to improve system reliability and reduce processing latency in high-stakes financial environments.
            </p>
          </motion.div>

          <motion.div
            data-aos="fade-left"
            className="relative"
          >
            <div className="glass-card p-8 rounded-lg space-y-4">
              <h3 className="text-2xl font-bold mb-6 text-gradient">Core Competencies</h3>
              <div className="space-y-3">
                {[
                  'Backend Development (Java, Spring Boot)',
                  'Distributed Systems & Microservices',
                  'ISO 20022 Payment Standards',
                  'Event-Driven Pipelines (Kafka, IBM MQ)',
                  'Cloud & Containers (AWS, GCP, Docker)',
                  'AI-Assisted Engineering & NLP',
                ].map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-2 h-2 bg-accent rounded-full animate-glow-pulse"></div>
                    <span className="text-foreground">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
              className="glass-card p-6 rounded-lg text-center hover:glow-effect transition-all group"
            >
              <item.icon className="h-10 w-10 mx-auto mb-4 text-accent group-hover:scale-110 transition-transform" />
              <h4 className="font-semibold mb-2 text-sm">{item.title}</h4>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
