import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, Phone, MapPin, Sparkles } from "lucide-react";

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" className="py-16 md:py-24 bg-white">
      <div className="container-conference" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-plum-100 text-plum-700 text-sm font-semibold mb-4 border border-plum-200">
            <Sparkles className="w-3.5 h-3.5" />
            Contact
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-plum-950 mb-4">
            Get in Touch
          </h2>

          <p className="text-plum-900/70 text-sm sm:text-base">
            Reach out to the ICISD 2027 organizing committee for paper submissions, registrations, or conference-related queries.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="space-y-4 max-w-xl mx-auto lg:mx-0"
          >
            {/* Email card */}
            <div className="bg-plum-50/60 border border-plum-200/80 rounded-2xl p-5 flex gap-4 shadow-card hover:shadow-card-hover hover:bg-white hover:border-plum-300 transition-all duration-300 hover:-translate-y-0.5 group">
              <div className="p-2.5 rounded-xl bg-plum-100 text-plum-700 group-hover:bg-plum-700 group-hover:text-champagne-100 transition-colors duration-300 shrink-0 h-fit">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-plum-700">Email</p>
                <a
                  href="mailto:icisd.vdp@srmist.edu.in"
                  className="text-plum-950 font-semibold break-all hover:text-plum-700 transition-colors"
                >
                  icisd.vdp@srmist.edu.in
                </a>
              </div>
            </div>

            {/* Phone card */}
            <div className="bg-plum-50/60 border border-plum-200/80 rounded-2xl p-5 flex gap-4 shadow-card hover:shadow-card-hover hover:bg-white hover:border-plum-300 transition-all duration-300 hover:-translate-y-0.5 group">
              <div className="p-2.5 rounded-xl bg-plum-100 text-plum-700 group-hover:bg-plum-700 group-hover:text-champagne-100 transition-colors duration-300 shrink-0 h-fit">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-plum-700">Mobile</p>
                <div className="space-y-1.5 mt-1">
                  <div>
                    <a
                      href="tel:+919791802182"
                      className="text-plum-950 font-semibold text-sm hover:text-plum-700 hover:underline tabular-nums"
                    >
                      +91 97918 02182
                    </a>
                  </div>
                  <div>
                    <a
                      href="tel:+919894699918"
                      className="text-plum-950 font-semibold text-sm hover:text-plum-700 hover:underline tabular-nums"
                    >
                      +91 98946 99918
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Location card */}
            <div className="bg-plum-50/60 border border-plum-200/80 rounded-2xl p-5 flex gap-4 shadow-card hover:shadow-card-hover hover:bg-white hover:border-plum-300 transition-all duration-300 hover:-translate-y-0.5 group">
              <div className="p-2.5 rounded-xl bg-plum-100 text-plum-700 group-hover:bg-plum-700 group-hover:text-champagne-100 transition-colors duration-300 shrink-0 h-fit">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-plum-700">Location</p>
                <p className="text-plum-950 font-medium leading-relaxed">
                  Department of Computer Science &amp; Engineering <br />
                  SRM Institute of Science &amp; Technology <br />
                  Vadapalani Campus, Chennai – 600026
                </p>
              </div>
            </div>

            {/* Registration QR card */}
            <div className="bg-plum-50/60 border border-plum-200/80 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 shadow-card hover:shadow-card-hover hover:bg-white hover:border-plum-300 transition-all duration-300 hover:-translate-y-0.5 group text-center mt-6">
              <p className="text-sm font-semibold text-plum-800">
                Scan to Register
              </p>
              <img
                src="/qr-register.jpg"
                alt="Registration QR Code"
                className="w-40 h-40 object-contain rounded-xl border border-plum-200 shadow-sm"
              />
            </div>
          </motion.div>

          {/* RIGHT – MAP */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="relative bg-white border border-plum-200/80 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group min-h-[350px] sm:min-h-[420px]"
          >
            <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm border border-plum-200 shadow-sm">
              <span className="text-xs font-semibold text-plum-900 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-plum-600" />
                SRM IST, Vadapalani
              </span>
            </div>
            <iframe
              title="SRMIST Vadapalani Campus Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5!2d80.2!3d13.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52677f8e2e3c3d%3A0x1b90e9bfaaa0f8f8!2sSRM%20Institute%20of%20Science%20and%20Technology%20-%20Vadapalani%20Campus!5e0!3m2!1sen!2sin!4v1"
              className="w-full h-full min-h-[350px] sm:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
