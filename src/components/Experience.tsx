import { motion } from 'framer-motion';
import { useEffect } from 'react';
import AOS from 'aos';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const experiences = [
    {
      title: 'Software Engineer',
      company: 'LexisNexis',
      period: 'Jul 2025 – Present',
      location: 'Raleigh, NC (Remote)',
      achievements: [
        'Built distributed Java Spring Boot ingestion services integrating FTP feeds and web pipelines for court documents.',
        'Developed Python automation and LangChain extraction workflows, reducing preprocessing effort by 40%.',
        'Engineered XML transformation pipelines converting unstructured legal documents into searchable entity-level datasets.',
        'Integrated NLP and LangChain-based retrieval and LLM-assisted validation workflows, improving metadata accuracy by 22%.',
        'Implemented secure SCP/SSH server-to-server transfer pipelines for high-volume exchange with external vendors.',
        'Enhanced React.js operational dashboards enabling teams to track batch execution status and failure trends.',
        'Optimized GCP Cloud Run monitoring alerts and GitHub Actions CI/CD automation, reducing investigation turnaround time by 28%.',
      ],
    },
    {
      title: 'Associate Software Engineer',
      company: 'Wells Fargo',
      period: 'Apr 2024 – May 2025',
      location: 'Charlotte, NC',
      achievements: [
        'Designed Spring Boot microservices for ACH and Fedwire payment processing handling millions of daily ISO 20022 transactions.',
        'Developed REST/SOAP interfaces ensuring standardized payment message exchange with Federal Reserve systems.',
        'Implemented Kafka-based event-driven processing pipelines reducing processing latency across transfer workflows by 18%.',
        'Secured backend services using OAuth 2.0 and JWT authentication for high-value financial data exchanges.',
        'Built React.js monitoring dashboards visualizing transfer lifecycle status, improving tracking efficiency by 25%.',
        'Automated compliance validation using Python and AI-assisted NLP, reducing manual verification workload by 35%.',
        'Containerized microservices with Docker and integrated Jenkins CI/CD with Splunk monitoring on AWS.',
      ],
    },
    {
      title: 'Java Developer',
      company: 'IBM',
      period: 'Dec 2021 – Jun 2023',
      location: 'Hyderabad, India',
      achievements: [
        'Developed multi-tier enterprise backend modules using Java Servlets, Struts, and JSF for claims processing workflows.',
        'Implemented JMS-based asynchronous messaging using IBM MQ for reliable communication between services.',
        'Designed DAO-layer persistence logic using Oracle PL/SQL, improving data retrieval efficiency by 25%.',
        'Optimized indexed SQL queries for high-volume claim validation pipelines reducing database response latency.',
        'Introduced React.js and Redux components into legacy JSF screens improving usability across claim review interfaces.',
        'Automated Maven-based build packaging and Jenkins deployment workflows improving release cycle reliability.',
        'Strengthened centralized exception handling and Log4j-based logging for distributed transactional processing.',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                data-aos="fade-up"
                data-aos-delay={index * 200}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-6 top-6 w-5 h-5 bg-accent rounded-full border-4 border-background animate-glow-pulse"></div>

                <div className="md:ml-20 glass-card p-8 rounded-lg hover:glow-effect transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-gradient mb-2">{exp.title}</h3>
                      <div className="flex items-center gap-2 text-lg text-foreground mb-1">
                        <Briefcase className="h-5 w-5 text-accent" />
                        {exp.company}
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {exp.period}
                      </div>
                    </div>
                    <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-mono">
                      {exp.location}
                    </span>
                  </div>

                  <ul className="space-y-3 mt-6">
                    {exp.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <span className="text-accent mt-1">▹</span>
                        <span className="text-muted-foreground">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
