import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import './Certificates.css'

const Certificates = () => {
  const certificatesData = [
    {
      id: 5,
      title: 'Nodevember 3.0 - Backend Development Workshop',
      issuer: 'R. C. Patel Institute of Technology',
      date: '3rd - 8th November 2025',
      description: 'Completed a five-day backend development workshop covering Node.js, Express.js, MongoDB, REST APIs and JavaScript-based server application development.',
      skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
      pdf: '/certificates/Kiran_Pawar_Nodevember_3_Certificate.pdf',
    },
    {
      id: 3,
      title: 'Data Visualisation: Empowering Business with Effective Insights',
      issuer: 'Tata Group - Forage',
      date: '29/11/2026',
      description: 'Completed practical business data visualisation tasks covering business scenario framing, visual selection, effective visual creation, and insight communication.',
      skills: ['Data Visualisation', 'Business Insights', 'Data Storytelling'],
      pdf: '/certificates/Kiran_Pawar_Tata_Data_Visualisation_Certificate.pdf',
    },
    {
      id: 4,
      title: 'Data Analytics Job Simulation',
      issuer: 'Deloitte - Forage',
      date: '29/11/2026',
      description: 'Completed a Deloitte job simulation with practical work in data analysis and forensic technology.',
      skills: ['Data Analytics', 'Forensic Technology', 'Data Analysis'],
      pdf: '/certificates/Kiran_Pawar_Deloitte_Data_Analytics_Certificate.pdf',
    },
    {
      id: 1,
      title: 'Full Stack Java with Angular',
      issuer: 'Symbiosis Skills & Professional University',
      date: '15/06/2026',
      description: 'Completed a certificate program focused on full stack Java development with Angular, covering modern web application building and enterprise software workflows.',
      skills: ['Java', 'Angular', 'Full Stack', 'Web Development'],
      image: '/assets/java-angular-certificate.svg',
    },
    {
      id: 2,
      title: 'Core Java, Advance Java & Spring Framework',
      issuer: 'R3 Systems India Pvt. Ltd.',
      date: '28.07.2025',
      description: 'Completed industrial training and internship covering Core Java, Advance Java, and Spring Framework with hands-on exposure to real-world application development.',
      skills: ['Core Java', 'Advanced Java', 'Spring', 'Internship'],
      image: '/assets/core-java-spring-certificate.svg',
    },
  ]

  const containerVariants = {
    initial: { opacity: 0 },
    whileInView: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
    viewport: { once: true },
  }

  const itemVariants = {
    initial: { opacity: 0, y: 30 },
    whileInView: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    viewport: { once: true },
  }

  return (
    <section className="certificates" id="certificates">
      <div className="certificates-container">
        <motion.h2 className="section-title" variants={itemVariants} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          Certifications & Training
        </motion.h2>

        <motion.div className="certificates-grid" variants={containerVariants} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
          {certificatesData.map((cert) => (
            <motion.div key={cert.id} className="certificate-card" variants={itemVariants} whileHover={{ y: -10 }}>
              <div className="cert-image-wrap">
                {cert.pdf ? (
                  <iframe
                    src={`${cert.pdf}#view=FitH`}
                    title={cert.title}
                    className="cert-image cert-pdf"
                    loading="lazy"
                  />
                ) : (
                  <img src={cert.image} alt={cert.title} className="cert-image" />
                )}
              </div>

              <div className="cert-content">
                <div className="cert-header-row">
                  <div className="cert-icon">
                    <FiAward size={40} />
                  </div>
                  <div className="cert-meta">
                    <p className="cert-issuer">{cert.issuer}</p>
                    <span className="cert-date">{cert.date}</span>
                  </div>
                </div>

                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-description">{cert.description}</p>

                <div className="cert-skills">
                  {cert.skills.map((skill, idx) => (
                    <span key={idx} className="skill-badge">
                      {skill}
                    </span>
                  ))}
                </div>
                {cert.pdf && (
                  <a
                    href={cert.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="certificate-link"
                  >
                    View Certificate
                  </a>
                )}
              </div>

              <div className="cert-decoration"></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Certificates



