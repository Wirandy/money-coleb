"use client";

import { useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [emailNotify, setEmailNotify] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");
  const [notifyStatus, setNotifyStatus] = useState("");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailNotify) return;

    setNotifyStatus("sending");
    setTimeout(() => {
      setNotifyStatus("success");
      setEmailNotify("");
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const response = await fetch("https://formsubmit.co/ajax/sitinjakwirandy@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: "New Contact from Money Colab Website"
        })
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Elements */}
      <div className="gradient-bg"></div>
      <div className="floating-shape shape-1"></div>
      <div className="floating-shape shape-2"></div>
      <div className="floating-shape shape-3"></div>

      {/* Floating Chat Bubble */}
      <div className="fixed bottom-8 right-8 z-50 animate-float">
        <button className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-teal-400 text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="ribbon-container">
          <div className="ribbon ribbon-1"><span className="ribbon-text">EARLY ACCESS • EARLY ACCESS • EARLY ACCESS • EARLY ACCESS • EARLY ACCESS •</span></div>
          <div className="ribbon ribbon-2"><span className="ribbon-text">EARLY ACCESS • EARLY ACCESS • EARLY ACCESS • EARLY ACCESS • EARLY ACCESS •</span></div>
          <div className="ribbon ribbon-3"><span className="ribbon-text">EARLY ACCESS • EARLY ACCESS • EARLY ACCESS • EARLY ACCESS • EARLY ACCESS •</span></div>
        </div>

        <div className="container relative z-10 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-10 fade-in-up">
              <div className="logo-glow w-28 h-28 bg-white/80 backdrop-blur-xl rounded-3xl flex items-center justify-center shadow-2xl border border-white/50 relative">
                <div className="absolute inset-0 overflow-hidden rounded-3xl">
                  <div className="sparkle" style={{ top: '20%', left: '20%' }}></div>
                  <div className="sparkle" style={{ top: '80%', left: '80%', animationDelay: '1s' }}></div>
                </div>
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-teal-400 rounded-2xl flex items-center justify-center animate-pulse-slow">
                  <span className="text-white font-bold text-4xl font-['Space_Grotesk']">MC</span>
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 fade-in-up" style={{ animationDelay: "0.2s" }}>
              <span className="gradient-text-animated">MONEY COLAB</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto fade-in-up leading-relaxed" style={{ animationDelay: "0.4s" }}>
              Start managing your finances together seamlessly. The future of collaborative money management is almost here.
            </p>

            <div className="max-w-lg mx-auto fade-in-up" style={{ animationDelay: "0.6s" }}>
              <form onSubmit={handleNotifySubmit} className="relative group">
                <div className="flex items-center gap-3">
                  <input
                    type="email"
                    value={emailNotify}
                    onChange={(e) => setEmailNotify(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-6 py-4 rounded-full border border-gray-200 bg-white/80 backdrop-blur-md focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all shadow-lg group-hover:shadow-xl min-w-0"
                    required
                  />
                  <button
                    type="submit"
                    className="btn-primary px-8 py-4 rounded-full text-base font-medium shadow-md hover:shadow-lg transition-all whitespace-nowrap"
                  >
                    {notifyStatus === "sending" ? "..." : notifyStatus === "success" ? "Joined!" : "Get Notified"}
                  </button>
                </div>
                {notifyStatus === "success" && (
                  <p className="text-teal-600 text-sm mt-3 font-medium animate-fade-in">
                    ✓ You're on the list! We'll verify your email shortly.
                  </p>
                )}
              </form>
              <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white"></div>
                  ))}
                </div>
                <p>Join 2,000+ others waiting for launch</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Download Section */}
      <section className="py-20 relative z-10">
        <div className="container px-6">
          <div className="glass-panel rounded-[2rem] p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-teal-400 to-purple-500"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Download Money Colab</h2>
            <p className="text-gray-600 mb-10 max-w-xl mx-auto">
              Get the early-access version directly from our website. App Store and Play Store versions coming soon.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href="/app-release.apk" download className="group relative px-8 py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-3 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg className="w-8 h-8 text-green-400" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.523 15.3414C17.523 15.3414 17.4795 15.3414 17.436 15.3414C17.3925 15.3414 17.349 15.3414 17.3055 15.3414C15.8265 16.1679 14.043 16.6029 12.1725 16.6029C10.302 16.6029 8.5185 16.1679 7.0395 15.3414C6.996 15.3414 6.9525 15.3414 6.909 15.3414C6.8655 15.3414 6.822 15.3414 6.7785 15.3414C5.865 14.8194 5.082 14.1234 4.473 13.2969C3.864 12.4704 3.429 11.5134 3.2115 10.5129C3.168 10.3389 3.0375 10.2084 2.8635 10.1649C2.6895 10.1214 2.5155 10.1649 2.385 10.2954L0.645 12.0354C0.471 12.2094 0.471 12.4704 0.645 12.6444C0.819 12.8184 1.08 12.8184 1.254 12.6444L2.82 11.0784C3.1245 12.3399 3.7335 13.5144 4.56 14.4714C5.3865 15.4284 6.4305 16.1679 7.605 16.6464L6.0825 19.6914C5.9955 19.8654 6.0825 20.0829 6.2565 20.1699C6.3 20.1917 6.3435 20.2134 6.387 20.2134C6.5175 20.2134 6.648 20.1264 6.6915 20.0394L8.2575 16.9074C9.4755 17.2554 10.7805 17.4729 12.129 17.4729C13.4775 17.4729 14.7825 17.2554 16.0005 16.9074L17.5665 20.0394C17.61 20.1699 17.784 20.2134 17.9145 20.1699C18.0885 20.0829 18.132 19.8654 18.045 19.6914L16.5225 16.6464C17.697 16.1679 18.741 15.4284 19.5675 14.4714C20.394 13.5144 21.003 12.3399 21.3075 11.0784L22.8735 12.6444C23.0475 12.8184 23.3085 12.8184 23.4825 12.6444C23.6565 12.4704 23.6565 12.2094 23.4825 12.0354L21.7425 10.2954C21.612 10.1649 21.438 10.1214 21.264 10.1649C21.09 10.2084 20.9595 10.3389 20.916 10.5129C20.6985 11.5134 20.2635 12.4704 19.6545 13.2969C19.0455 14.1234 18.2625 14.8194 17.349 15.3414H17.523ZM7.8225 12.6879C7.3435 12.6879 6.9525 12.2969 6.9525 11.8179C6.9525 11.3389 7.3435 10.9479 7.8225 10.9479C8.3015 10.9479 8.6925 11.3389 8.6925 11.8179C8.6925 12.2969 8.3015 12.6879 7.8225 12.6879ZM16.5225 12.6879C16.0435 12.6879 15.6525 12.2969 15.6525 11.8179C15.6525 11.3389 16.0435 10.9479 16.5225 10.9479C17.0015 10.9479 17.3925 11.3389 17.3925 11.8179C17.3925 12.2969 17.0015 12.6879 16.5225 12.6879Z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs text-gray-400">Download for</div>
                  <div className="text-lg font-bold">Android</div>
                </div>
              </a>


            </div>
            <p className="mt-6 text-sm text-gray-400">Early access build v0.1.0 • 52kB</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 relative z-10">
        <div className="container px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Users Waiting", value: "2,000+" },
              { label: "Collaborations", value: "500+" },
              { label: "Countries", value: "15+" },
              { label: "Rating", value: "4.9/5" }
            ].map((stat, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl">
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 relative z-10">
        <div className="container px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Simple steps to start your collaborative financial journey</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-blue-200 to-transparent -z-10"></div>

            {[
              { title: "Create Account", desc: "Create your personal account to get started.", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
              { title: "Add People", desc: "Add people to join your group and start collaborating.", icon: "M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" },
              { title: "Track Together", desc: "Track expenses and manage finances together in real-time.", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" }
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 mx-auto bg-white rounded-full shadow-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-blue-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center text-white">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={step.icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-24 relative z-10 bg-white/30 backdrop-blur-sm">
        <div className="container px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Shared Workspace", desc: "Collaborate in real-time with partners, roommates, or family members.", color: "blue" },
              { title: "Secure & Private", desc: "Bank-level encryption keeps your financial data safe.", color: "teal" },
              { title: "Smart Insights", desc: "Track spending patterns and reach financial goals faster.", color: "purple" }
            ].map((feature, i) => (
              <div key={i} className="glass-card p-8 rounded-3xl group cursor-pointer">
                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-50 flex items-center justify-center mb-6 text-${feature.color}-500 group-hover:scale-110 transition-transform`}>
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Section */}
      <section className="py-24 relative z-10">
        <div className="container px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Product Roadmap</h2>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {[
              { phase: "Phase 1: Beta", status: "Current", items: ["Core Collaboration", "Expense Tracking", "Basic Reports"], active: true },
              { phase: "Phase 2: Launch", status: "Coming Soon", items: ["Mobile Apps", "Bank Sync", "Budget Goals"], active: false },
              { phase: "Phase 3: Future", status: "Planned", items: ["Investment Tracking", "AI Advisor", "Multi-currency"], active: false }
            ].map((phase, i) => (
              <div key={i} className={`glass-card p-8 rounded-2xl flex flex-col md:flex-row items-center gap-6 ${phase.active ? 'border-blue-400 shadow-lg' : 'opacity-70'}`}>
                <div className="w-full md:w-1/4">
                  <h3 className="text-xl font-bold">{phase.phase}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-2 ${phase.active ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                    {phase.status}
                  </span>
                </div>
                <div className="w-full md:w-3/4 grid grid-cols-3 gap-4">
                  {phase.items.map((item, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className={`w-2 h-2 rounded-full ${phase.active ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-24 relative z-10">
        <div className="container px-6">
          <div className="max-w-5xl mx-auto">
            <div className="glass-panel rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row">
              <div className="md:w-2/5 bg-gradient-to-br from-blue-600 to-teal-500 p-12 text-white relative overflow-hidden">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <h3 className="text-3xl font-bold mb-6">Get in Touch</h3>
                    <p className="text-blue-50 mb-8 leading-relaxed">Have questions about our upcoming launch? We'd love to hear from you.</p>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                      </div>
                      <span className="font-medium">sitinjakwirandy@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                      </div>
                      <span className="font-medium">Jakarta, Indonesia</span>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse-slow"></div>
              </div>

              <div className="md:w-3/5 p-12 bg-white/50">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="group">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                      <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/60 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="group">
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/60 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="group">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/60 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none" placeholder="How can we help you?" />
                  </div>
                  {submitStatus === "success" && <div className="p-4 bg-green-50/80 backdrop-blur-sm border border-green-200 rounded-xl text-green-700 flex items-center gap-2">✓ Message sent successfully!</div>}
                  {submitStatus === "error" && <div className="p-4 bg-red-50/80 backdrop-blur-sm border border-red-200 rounded-xl text-red-700 flex items-center gap-2">✗ Failed to send. Please try again.</div>}
                  <button type="submit" disabled={isSubmitting} className="w-full btn-primary py-4 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">{isSubmitting ? "Sending..." : "Send Message"}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-500 text-sm relative z-10 border-t border-gray-200/50 bg-white/30 backdrop-blur-sm">
        <div className="container px-6">

          <p className="mb-4">&copy; 2025 Money Colab. All rights reserved.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
