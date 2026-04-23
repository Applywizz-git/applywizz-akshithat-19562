import { useEffect } from 'react';
import { motion } from 'framer-motion';
import AOS from 'aos';
import { 
  Server, 
  Cloud, 
  Container, 
  GitBranch, 
  Shield, 
  Activity,
  Code,
  Code2,
  Database,
  MessageSquare,
  TestTube,
  Users
} from 'lucide-react';

const Skills = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const skillCategories = [
    {
      icon: Code,
      title: 'Programming',
      skills: ['Java', 'Python', 'JavaScript', 'SQL'],
      color: 'text-yellow-500',
    },
    {
      icon: Server,
      title: 'Backend & App Development',
      skills: ['Spring Boot', 'REST APIs', 'Microservices', 'Server-to-Server Integrations', 'XML (ISO 20022)', 'SOAP Services'],
      color: 'text-blue-500',
    },
    {
      icon: Code2,
      title: 'Frontend Development',
      skills: ['React.js', 'Redux', 'HTML5', 'CSS3'],
      color: 'text-cyan-500',
    },
    {
      icon: MessageSquare,
      title: 'Messaging & Distributed Processing',
      skills: ['Apache Kafka', 'RabbitMQ', 'JMS', 'IBM MQ', 'Event-Driven Pipelines'],
      color: 'text-pink-500',
    },
    {
      icon: Cloud,
      title: 'Cloud, Containers & DevOps',
      skills: ['AWS (EC2, ECS, RDS)', 'GCP (Cloud Run, Cloud Storage)', 'Docker', 'Jenkins', 'GitHub Actions', 'Maven', 'Gradle', 'Git'],
      color: 'text-orange-500',
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['Oracle', 'SQL Server', 'MySQL', 'MongoDB'],
      color: 'text-indigo-500',
    },
    {
      icon: Shield,
      title: 'Security & Testing',
      skills: ['OAuth 2.0', 'JWT', 'TLS/HTTPS', 'JUnit', 'Mockito', 'TestNG', 'Cucumber', 'Integration Testing', 'TDD'],
      color: 'text-red-500',
    },
    {
      icon: Activity,
      title: 'Monitoring & Developer Tools',
      skills: ['Splunk', 'AWS CloudWatch', 'Log4j', 'IntelliJ IDEA', 'VS Code', 'Postman', 'Jira', 'Linux', 'Bash'],
      color: 'text-green-500',
    },
    {
      icon: Container,
      title: 'Python & AI-Assisted Engineering',
      skills: ['Automation Scripts', 'Data Processing Pipelines', 'Web Scraping', 'NLP Pipelines', 'LLM Integration', 'RAG (LangChain)'],
      color: 'text-violet-500',
    },
  ];

  return (
    <section id="skills" className="py-10 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 left-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A specialized toolkit for enterprise-grade backend engineering, distributed processing, and AI-assisted automation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              data-aos="zoom-in"
              data-aos-delay={index * 50}
              className="glass-card p-6 rounded-lg hover:glow-effect transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-accent/10 rounded-lg group-hover:scale-110 transition-transform">
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="px-3 py-1.5 bg-secondary/50 text-secondary-foreground rounded-full text-sm hover:bg-accent/20 hover:text-accent transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          data-aos="fade-up"
          className="mt-16 text-center max-w-3xl mx-auto glass-card p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold mb-4 text-gradient">Always Evolving</h3>
          <p className="text-muted-foreground leading-relaxed">
            I am committed to staying at the forefront of backend engineering and distributed systems. 
            Currently exploring generative AI integrations, Large Language Model (LLM) fine-tuning, 
            and advanced RAG architectures to build more intelligent and automated enterprise workflows.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
