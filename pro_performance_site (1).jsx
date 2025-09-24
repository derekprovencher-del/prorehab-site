{
  "name": "Pro Performance Site",
  "type": "code/react",
  "content": "// This is a full React project entry file for deployment
// Create React App or Vite project structure will be needed

import { useState } from \"react\";
import { motion } from \"framer-motion\";
import { Mail, Phone, Dumbbell, Activity } from \"lucide-react\";

function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className={\n        'px-4 py-2 rounded-xl font-semibold transition ' +\n        (props.className || '')\n      }\n    >
      {children}
    </button>
  );
}

function Card({ children, className }) {
  return <div className={\"bg-white rounded-2xl \" + className}>{children}</div>;
}

function CardContent({ children, className }) {
  return <div className={\"\" + className}>{children}</div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className=\"min-h-screen bg-gray-50 text-gray-900\">\n      {/* Header */}\n      <header className=\"bg-black text-white shadow-md sticky top-0 z-50\">\n        <div className=\"max-w-6xl mx-auto flex justify-between items-center p-4\">\n          <h1 className=\"text-2xl font-bold text-red-600\">Pro Performance & Rehab</h1>\n          <nav className=\"hidden md:flex gap-6 text-lg\">\n            <a href=\"#services\" className=\"hover:text-red-500\">Services</a>\n            <a href=\"#about\" className=\"hover:text-red-500\">About</a>\n            <a href=\"#contact\" className=\"hover:text-red-500\">Contact</a>\n          </nav>\n          <Button className=\"bg-red-600 hover:bg-red-700 hidden md:block\">Book Now</Button>\n          <button\n            className=\"md:hidden\"\n            onClick={() => setMenuOpen(!menuOpen)}\n          >\n            ☰\n          </button>\n        </div>\n        {menuOpen && (\n          <div className=\"md:hidden flex flex-col gap-2 px-4 pb-4 bg-black\">\n            <a href=\"#services\" className=\"hover:text-red-500\">Services</a>\n            <a href=\"#about\" className=\"hover:text-red-500\">About</a>\n            <a href=\"#contact\" className=\"hover:text-red-500\">Contact</a>\n          </div>\n        )}\n      </header>\n
      {/* Hero */}\n      <section className=\"bg-[url('https://images.unsplash.com/photo-1605296867304-46d5465a13f1')] bg-cover bg-center h-[70vh] flex items-center justify-center text-white\">\n        <div className=\"bg-black/60 p-8 rounded-2xl max-w-2xl text-center\">\n          <motion.h2\n            initial={{ opacity: 0, y: 20 }}\n            animate={{ opacity: 1, y: 0 }}\n            transition={{ duration: 0.6 }}\n            className=\"text-4xl md:text-5xl font-bold mb-4\"\n          >\n            Train Hard. Recover Strong.\n          </motion.h2>\n          <p className=\"mb-6 text-lg md:text-xl\">\n            Helping athletes and adults reach peak performance with expert physical therapy and strength training.\n          </p>\n          <a href=\"#contact\">\n            <Button size=\"lg\" className=\"bg-red-600 hover:bg-red-700\">Get Started</Button>\n          </a>\n        </div>\n      </section>\n
      {/* Services */}\n      <section id=\"services\" className=\"py-16 max-w-6xl mx-auto px-6\">\n        <h3 className=\"text-3xl font-bold text-center mb-10\">Our Services</h3>\n        <div className=\"grid md:grid-cols-2 gap-8\">\n          <Card className=\"shadow-lg\">\n            <CardContent className=\"p-6 flex flex-col items-center text-center\">\n              <Activity className=\"w-12 h-12 text-red-600 mb-4\" />\n              <h4 className=\"text-xl font-semibold mb-2\">Physical Therapy</h4>\n              <p>\n                Evidence-based rehab tailored to your needs—whether recovering from injury, surgery, or aiming to move pain-free.\n              </p>\n            </CardContent>\n          </Card>\n
          <Card className=\"shadow-lg\">\n            <CardContent className=\"p-6 flex flex-col items-center text-center\">\n              <Dumbbell className=\"w-12 h-12 text-red-600 mb-4\" />\n              <h4 className=\"text-xl font-semibold mb-2\">Performance Training</h4>\n              <p>\n                Customized strength & conditioning programs to build muscle, increase speed, and maximize athletic potential.\n              </p>\n            </CardContent>\n          </Card>\n        </div>\n      </section>\n
      {/* About */}\n      <section id=\"about\" className=\"py-16 bg-gray-100 px-6\">\n        <div className=\"max-w-4xl mx-auto text-center\">\n          <h3 className=\"text-3xl font-bold mb-6\">About Us</h3>\n          <p className=\"text-lg leading-relaxed\">\n            At Pro Performance & Rehab LLC, we combine the science of rehabilitation with advanced strength and conditioning. Led by licensed physical therapist and strength coach <span className=\"font-semibold\">Derek Provencher, PT, DPT, CSCS</span>, our mission is to empower athletes and motivated adults to push their physical limits, recover effectively, and perform at their best.\n          </p>\n        </div>\n      </section>\n
      {/* Contact & Booking */}\n      <section id=\"contact\" className=\"py-16 px-6 max-w-4xl mx-auto\">\n        <h3 className=\"text-3xl font-bold text-center mb-10\">Book a Session</h3>\n
        {!submitted ? (\n          <form\n            action=\"https://formspree.io/f/your_form_id\"\n            method=\"POST\"\n            onSubmit={() => setSubmitted(true)}\n            className=\"bg-white shadow-lg rounded-2xl p-8 grid gap-6\"\n          >\n            <input\n              type=\"text\"\n              name=\"name\"\n              placeholder=\"Your Name\"\n              required\n              className=\"border p-3 rounded-lg w-full\"\n            />\n            <input\n              type=\"email\"\n              name=\"email\"\n              placeholder=\"Your Email\"\n              required\n              className=\"border p-3 rounded-lg w-full\"\n            />\n            <select\n              name=\"service\"\n              required\n              className=\"border p-3 rounded-lg w-full\"\n            >\n              <option value=\"\">Select a Service</option>\n              <option value=\"Physical Therapy\">Physical Therapy</option>\n              <option value=\"Performance Training\">Performance Training</option>\n            </select>\n            <input\n              type=\"datetime-local\"\n              name=\"time\"\n              required\n              className=\"border p-3 rounded-lg w-full\"\n            />\n            <Button type=\"submit\" className=\"bg-red-600 hover:bg-red-700 w-full\">\n              Submit Request\n            </Button>\n          </form>\n        ) : (\n          <div className=\"text-center bg-green-100 text-green-700 p-6 rounded-xl\">\n            <h4 className=\"text-xl font-semibold mb-2\">Thank you!</h4>\n            <p>We received your booking request and will contact you shortly.</p>\n          </div>\n        )}\n
        <div className=\"flex flex-col md:flex-row gap-8 justify-center text-center mt-12\">\n          <div className=\"flex flex-col items-center\">\n            <Mail className=\"w-8 h-8 text-red-600 mb-2\" />\n            <p>properformanceandrehab@gmail.com</p>\n          </div>\n          <div className=\"flex flex-col items-center\">\n            <Phone className=\"w-8 h-8 text-red-600 mb-2\" />\n            <p>(772) 485-2212</p>\n          </div>\n        </div>\n      </section>\n
      {/* Footer */}\n      <footer className=\"bg-black text-white text-center py-6 mt-10\">\n        <p>© {new Date().getFullYear()} Pro Performance & Rehab LLC. All Rights Reserved.</p>\n      </footer>\n    </div>\n  );
}
"
}]}
