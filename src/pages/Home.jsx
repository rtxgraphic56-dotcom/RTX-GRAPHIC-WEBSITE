
import { motion } from 'framer-motion'

function Home() {
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  }

  return (
    <>
      <section className="hero-section">

        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero-tag" variants={item}>
            WELCOME TO RTX GRAPHIC
          </motion.p>

          <motion.h1 variants={item}>
            WE CREATE
            <br />
            <span>DIGITAL</span> EXPERIENCES
            <br />
            THAT INSPIRE.
          </motion.h1>

          <motion.p className="hero-description" variants={item}>
            We build powerful brands, stunning graphics,
            motion videos and creative digital experiences
            that make your business stand out.
          </motion.p>

          <motion.div className="hero-buttons" variants={item}>
            <motion.a
              href="/portfolio"
              className="btn-primary"
              whileHover={{ scale: 1.07, y: -4 }}
              whileTap={{ scale: 0.96 }}
            >
              EXPLORE PORTFOLIO
            </motion.a>

            <motion.a
              href="/contact"
              className="btn-secondary"
              whileHover={{ scale: 1.07, y: -4 }}
              whileTap={{ scale: 0.96 }}
            >
              LET'S TALK
            </motion.a>
          </motion.div>

          <motion.div className="hero-highlights" variants={item}>
            {[
              ['6+', 'Years Experience'],
              ['7+', 'Creative Services'],
              ['100%', 'Creative Focus']
            ].map(([number, label]) => (
              <div key={label}>
                <h3>{number}</h3>
                <p>{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.7, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <motion.div
            className="hero-circle hero-photo"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <img
              src="/images/profile.png"
              alt="RTX GRAPHIC"
              className="hero-profile"
            />
          </motion.div>

          <div className="hero-floating-text">
            DESIGN • CREATE • INSPIRE
          </div>
        </motion.div>

      </section>
    </>
  )
}

export default Home
