"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Award,
  Code,
  Briefcase,
  Star,
  TrendingUp,
  Zap,
  Download,
  MapPin,
  GraduationCap,
  Menu,
  X,
  Building2,
  Users,
  Target,
  ExternalLink,
  Send,
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [skillsVisible, setSkillsVisible] = useState(false)

  const roles = [
    "UI/UX Designer",
    "Product Designer",
    "UX Researcher",
    "Human-Centered Designer",
  ]

  useEffect(() => {
    const currentRole = roles[currentIndex]
    if (displayText.length < currentRole.length) {
      const timeout = setTimeout(() => {
        setDisplayText(currentRole.slice(0, displayText.length + 1))
      }, 80)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setDisplayText("")
        setCurrentIndex((prev) => (prev + 1) % roles.length)
      }, 2500)
      return () => clearTimeout(timeout)
    }
  }, [displayText, currentIndex])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "experience", "projects", "achievements", "education", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
          if (entry.target.id === "skills") {
            setSkillsVisible(true)
          }
        }
      })
    }, observerOptions)

    // Observe all sections and cards
    const elementsToAnimate = document.querySelectorAll(".animate-on-scroll")
    elementsToAnimate.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const projects = [
  {
  title: "E-Kaksha – Online Learning Platform",
  period: "Aug 2024 - Dec 2024",
  description:
  "Developed an interactive learning platform prototype using Figma, focusing on intuitive navigation and responsive interface design. Created wireframes, high-fidelity designs, and user flow diagrams to map platform interactions.",
  metrics: [
  { value: "100%", label: "Mobile Ready" },
  { value: "UX", label: "Focused" },
  { value: "User", label: "Tested" },
  ],
  technologies: ["Figma", "UX Research", "Wireframing", "Prototyping", "Design Systems"],
  gradient: "from-blue-400 to-teal-400",
  bgGradient: "from-blue-400/10 to-teal-400/10",
  github: "https://shorturl.at/QPNO5",
  },
    {
      title: "Neighbor Fit – Neighborhood Matching App",
      period: "May 2024 - June 2024",
      description:
        "Crafted intuitive search-to-detail user flow, reducing search friction by 28%. Built structured filtering system, improving comparison efficiency by 30% with user-centered design approach.",
      metrics: [
        { value: "28%", label: "Search Friction Reduced" },
        { value: "30%", label: "Efficiency Improved" },
        { value: "Responsive", label: "Design" },
      ],
      technologies: ["Figma", "Information Architecture", "User Flow Design", "Interaction Design"],
      gradient: "from-emerald-400 to-green-400",
      bgGradient: "from-emerald-400/10 to-green-400/10",
      github: "https://surl.li/gogrmm",
    },
    {
      title: "Nexus Pay – Mobile Fintech Application",
      period: "Jan 2023 - April 2023",
      description:
        "Crafted a dark-mode mobile fintech interface with structured dashboard, virtual card display, and transaction tracking system. Developed an interactive analytics dashboard improving financial data visibility and decision clarity by 25%.",
      metrics: [
        { value: "25%", label: "Clarity Improved" },
        { value: "Dark", label: "Mode" },
        { value: "Analytics", label: "Dashboard" },
      ],
      technologies: ["Figma", "Mobile UI Design", "Dashboard Design", "Interaction Design"],
      gradient: "from-indigo-400 to-purple-400",
      bgGradient: "from-indigo-400/10 to-purple-400/10",
      github: "https://url-shortener.me/DRK5",
    },
  {
  title: "WEBIZO – Digital Solutions Platform",
  period: "2024",
  description:
  "Designed a comprehensive web agency platform showcasing high-performing websites and digital solutions. Created compelling landing pages with focus on transforming client visions into custom websites for maximum business impact. Implemented modern web design patterns emphasizing conversion optimization and user engagement.",
  metrics: [
  { value: "High", label: "Performance" },
  { value: "Custom", label: "Solutions" },
  { value: "Business", label: "Growth" },
  ],
  technologies: ["Figma", "Web Design", "Landing Pages", "UI/UX", "Conversion Design"],
  gradient: "from-orange-400 to-red-400",
  bgGradient: "from-orange-400/10 to-red-400/10",
  github: "https://www.figma.com/proto/K4FBf2gdsWixHqBAyXyppI/WEBIZO?node-id=9205-5942&t=wy2UsiklkubJgGza-0&scaling=min-zoom&content-scaling=fixed&page-id=40%3A1498&starting-point-node-id=9230%3A8130",
  },
  {
  title: "Hush Wallet – Electronic Wallet Design",
  period: "2024",
  description:
  "Designed a comprehensive digital wallet interface featuring secure payment flows, transaction history tracking, and intuitive card management. Implemented modern fintech UI patterns with emphasis on security indicators, biometric authentication integration, and seamless peer-to-peer transfer experience.",
  metrics: [
  { value: "Secure", label: "Payments" },
  { value: "Modern", label: "UI/UX" },
  { value: "Fast", label: "Transfers" },
  ],
  technologies: ["Figma", "Mobile Design", "Fintech UX", "Prototyping", "User Flows"],
  gradient: "from-purple-400 to-pink-400",
  bgGradient: "from-purple-400/10 to-pink-400/10",
  github: "https://www.figma.com/proto/BGb317UhZtJ5ttHvaTI8SM/Hush-Wallet?node-id=9-76",
  },
  ]

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.target as HTMLFormElement
    const formData = new FormData(form)

    try {
      const response = await fetch("https://formspree.io/f/xwkygjgr", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      })

      if (response.ok) {
        alert("Message sent successfully!")
        form.reset()
      } else {
        alert("Message could not be sent. Please try again.")
      }
    } catch (error) {
      alert("An error occurred. Please try again later.")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/10 backdrop-blur-2xl border-b border-cyan-400/20 shadow-lg shadow-cyan-500/10 animate-slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <div className="font-bold text-lg sm:text-xl bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg animate-pulse">
              Priyanshu Sahay
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {[
                { id: "home", label: "Home" },
                { id: "about", label: "About" },
                { id: "experience", label: "Experience" },
                { id: "skills", label: "Skills" },
                { id: "projects", label: "Projects" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-all duration-300 hover:text-cyan-300 hover:drop-shadow-lg hover:shadow-cyan-300/50 ${
                    activeSection === item.id ? "text-cyan-300 drop-shadow-lg shadow-cyan-300/50" : "text-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                size="sm"
                className="bg-gradient-to-r from-cyan-500/80 to-blue-500/80 hover:from-cyan-400/90 hover:to-blue-400/90 border-0 shadow-lg shadow-cyan-500/30 backdrop-blur-sm hover:shadow-cyan-400/40 transition-all duration-300"
              >
                Hire Me
              </Button>
            </div>

            <button className="md:hidden text-slate-100 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-cyan-400/20 bg-slate-900/20 backdrop-blur-2xl rounded-b-lg">
              <div className="flex flex-col space-y-4 px-2">
                {[
                  { id: "home", label: "Home" },
                  { id: "about", label: "About" },
                  { id: "experience", label: "Experience" },
                  { id: "skills", label: "Skills" },
                  { id: "projects", label: "Projects" },
                  { id: "contact", label: "Contact" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id)
                      setIsMenuOpen(false)
                    }}
                    className={`text-left text-base font-medium transition-colors hover:text-cyan-300 py-2 px-3 rounded-lg hover:bg-slate-700/30 ${
                      activeSection === item.id ? "text-cyan-300" : "text-slate-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <Button
                  onClick={() => {
                    scrollToSection("contact")
                    setIsMenuOpen(false)
                  }}
                  size="sm"
                  className="bg-gradient-to-r from-cyan-500/80 to-blue-500/80 hover:from-cyan-400/90 hover:to-blue-400/90 border-0 shadow-lg shadow-cyan-500/30 backdrop-blur-sm hover:shadow-cyan-400/40 transition-all duration-300 mx-3 mt-2"
                >
                  Hire Me
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section
        id="home"
        className="relative py-20 sm:py-24 px-4 sm:px-6 text-center min-h-screen flex items-center overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-float shadow-2xl shadow-cyan-400/20"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl animate-float-delayed shadow-2xl shadow-blue-400/20"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/5 rounded-full blur-3xl animate-float-slow shadow-2xl shadow-purple-400/10"></div>
        </div>

        <div className="relative max-w-6xl mx-auto z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-300 px-4 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-medium mb-6 sm:mb-8 border border-emerald-500/20 backdrop-blur-sm shadow-lg shadow-emerald-500/20 animate-fade-in-up">
            <div className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse shadow-lg shadow-emerald-300/50"></div>
            <span className="hidden sm:inline">Open to Work - Available Immediately</span>
            <span className="sm:hidden">Available Now</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
            <div className="order-2 lg:order-1 animate-fade-in-left">
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-center lg:text-left">
                <span className="bg-gradient-to-r from-slate-100 via-cyan-200 to-blue-200 bg-clip-text text-transparent drop-shadow-lg">
                  Priyanshu Sahay
                </span>
              </h1>
              <div className="h-12 sm:h-16 mb-4 sm:mb-6">
                <p className="text-lg sm:text-xl md:text-3xl font-medium text-center lg:text-left">
                  <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg">
                    {displayText}
                  </span>
                  <span className="animate-pulse text-cyan-300 drop-shadow-lg">|</span>
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-200 mb-6 sm:mb-8 max-w-2xl leading-relaxed text-center lg:text-left mx-auto lg:mx-0">
                Passionate UI/UX Designer with expertise in user research, wireframing, and prototyping. Proven track record of designing user-centered interfaces that enhance engagement and conversion rates.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  onClick={() => scrollToSection("contact")}
                  size="lg"
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 px-6 py-3 text-base shadow-lg shadow-cyan-500/30 border-0 hover:shadow-cyan-400/40 transition-all duration-300 w-full sm:w-auto"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Get In Touch
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="px-6 py-3 text-base bg-slate-700/40 border-slate-600 hover:bg-slate-600/40 text-slate-100 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-300 w-full sm:w-auto"
                >
                  <a
                    href="/Priyanshu_Sahay _CV (UI).pdf"
                    download="Priyanshu_Sahay_CV.pdf"
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>

                </Button>
              </div>
            </div>

            <div className="order-1 lg:order-2 animate-fade-in-right">
              <div className="relative flex justify-center">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-2xl animate-pulse shadow-2xl shadow-cyan-400/30"></div>
                <Image
                  src="/priyanshu.jpeg"
                  alt="Priyanshu Sahay - Professional Photo"
                  width={320}
                  height={320}
                  className="relative w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full border-4 border-cyan-400/50 shadow-2xl shadow-cyan-400/20"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
            {[
              { number: "3+", label: "Years of Learning", delay: "0ms" },
              { number: "9+", label: "Design Projects", delay: "100ms" },
              { number: "2", label: "Hackathons Won", delay: "200ms" },
              { number: "930", label: "CodeChef Rating", delay: "300ms" },
            ].map((stat, index) => (
              <Card
                key={index}
                className="p-4 sm:p-6 text-center bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20 animate-fade-in-up group"
                style={{ animationDelay: stat.delay }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-xs sm:text-sm text-slate-300 group-hover:text-slate-200 transition-colors duration-300">
                  {stat.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-20 px-6 bg-slate-800/30 animate-on-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                Professional Summary
              </span>
            </h2>
            <p className="text-xl text-slate-200 max-w-2xl mx-auto">
              Dedicated software engineer with a passion for creating efficient, scalable solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-left">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-slate-200 leading-relaxed mb-6">
                  I am a passionate <strong className="text-blue-300">UI/UX Designer</strong> currently
                  pursuing B.Tech in Computer Science Engineering at Lovely Professional University. With hands-on
                  experience in user research, design systems, and prototyping, I specialize in creating user-centered interfaces that drive engagement and conversions.
                </p>

                <p className="text-lg text-slate-200 leading-relaxed mb-8">
                  My professional experience includes a successful internship at NATROMECH INFRASOLUTIONS as a UI/UX & Product Design Intern, where I led end-to-end design of responsive web interfaces and collaborated with developers to implement scalable UI components. I have consistently demonstrated my ability to deliver high-quality designs under tight deadlines while maintaining accessibility best practices.
                </p>

                <div className="space-y-4">
                  {[
                    { icon: Target, text: "User Research and Usability Testing" },
                    { icon: Users, text: "Cross-functional Product Collaboration" },
                    { icon: Building2, text: "Design Systems and Responsive Design" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-3 bg-slate-700/30 rounded-lg border border-slate-600/50"
                    >
                      <item.icon className="h-6 w-6 text-blue-300" />
                      <span className="text-slate-100 font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="animate-fade-in-right">
              <div className="flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-teal-500/10 rounded-2xl blur-xl"></div>
                  <Image
                    src="/priyanshu.jpeg"
                    alt="Priyanshu Sahay - Professional Portrait"
                    width={384}
                    height={384}
                    className="relative w-96 h-auto object-cover rounded-2xl border-2 border-slate-600/30 shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-20 px-6 animate-on-scroll">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                Professional Experience
              </span>
            </h2>
            <p className="text-xl text-slate-200">Delivering impactful solutions in professional environments</p>
          </div>

          <Card className="p-8 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-cyan-500/10 animate-fade-in-up">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-start gap-4">
                <div className="p-4 bg-gradient-to-r from-blue-400/15 to-teal-400/15 rounded-xl border border-blue-400/20">
                  <Briefcase className="h-8 w-8 text-blue-300" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-slate-100">UI/UX & Product Design Intern</h3>
                  <a 
                    href="https://www.natromech.in/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xl font-medium text-blue-300 mb-2 hover:text-blue-200 transition-colors inline-flex items-center gap-2 group"
                  >
                    NATROMECH INFRASOLUTIONS
                    <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <p className="text-slate-300 mt-2">Remote Position • Website designed by me</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge variant="outline" className="px-4 py-2 bg-blue-400/10 border-blue-400/20 text-blue-300">
                  May 2025 - July 2025
                </Badge>
                <a 
                  href="https://www.natromech.in/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-300 hover:text-blue-200 transition-colors flex items-center gap-1 text-sm"
                  title="Visit Natromech Website (Designed by me)"
                >
                  <ExternalLink className="h-5 w-5" />
                  <span>Website</span>
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-semibold text-blue-300 text-lg">Key Achievements & Responsibilities:</h4>
              <ul className="space-y-4 text-slate-200">
                {[
                  "Led end-to-end UI/UX design of responsive web interfaces in Figma, increasing user engagement by 23%",
                  "Implemented user-centered design strategies and accessibility best practices, reducing bounce rate by 19%",
                  "Collaborated with developers to implement scalable UI components using React.js and Tailwind CSS, improving mobile usability by 30%",
                  "Analyzed user behavior with Google Analytics (GA4) to optimize content structure and enhance conversion-focused design decisions",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4 p-3 bg-slate-800/20 rounded-lg">
                    <div className="w-2 h-2 bg-blue-300 rounded-full mt-3 flex-shrink-0"></div>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-slate-600">
                <h4 className="font-semibold text-blue-300 mb-4 text-lg">Tools & Methods:</h4>
                <div className="flex flex-wrap gap-3">
                  {["Figma", "UX Research", "Wireframing", "Prototyping", "Google Analytics GA4", "React.js", "Tailwind CSS"].map((tech) => (
                    <Badge key={tech} className="bg-slate-600/40 text-slate-100 border-slate-500 px-3 py-1">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section id="skills" className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-800/30 animate-on-scroll">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                Technical Skills
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl mx-auto px-4">
              Comprehensive expertise across modern development technologies
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                title: "UI/UX Design Skills",
                icon: Code,
                skills: [
                  { name: "User Research & Personas", level: "Expert", color: "from-yellow-300 to-orange-300" },
                  { name: "Wireframing & Prototyping", level: "Expert", color: "from-blue-300 to-teal-300" },
                  { name: "Information Architecture", level: "Advanced", color: "from-emerald-300 to-green-300" },
                  { name: "Usability Testing", level: "Advanced", color: "from-indigo-300 to-purple-300" },
                ],
              },
              {
                title: "Design Tools & Platforms",
                icon: Zap,
                skills: [
                  { name: "Figma", level: "Expert", color: "from-teal-300 to-blue-300" },
                  { name: "Adobe XD", level: "Advanced", color: "from-emerald-300 to-green-300" },
                  { name: "Framer", level: "Advanced", color: "from-slate-300 to-gray-300" },
                  { name: "Design Systems", level: "Expert", color: "from-indigo-300 to-purple-300" },
                ],
              },
              {
                title: "Analytics & Soft Skills",
                icon: TrendingUp,
                skills: [
                  { name: "Google Analytics (GA4)", level: "Expert", color: "from-emerald-300 to-green-300" },
                  { name: "Cross-functional Collaboration", level: "Expert", color: "from-blue-300 to-teal-300" },
                  { name: "Interaction Design", level: "Advanced", color: "from-orange-300 to-amber-300" },
                  { name: "Responsive Design", level: "Expert", color: "from-indigo-300 to-purple-300" },
                ],
              },
              {
                title: "Programming Languages",
                icon: Star,
                skills: [
                  { name: "JavaScript", level: "Advanced", color: "from-purple-300 to-pink-300" },
                  { name: "HTML/CSS", level: "Expert", color: "from-blue-300 to-teal-300" },
                  { name: "C++", level: "Intermediate", color: "from-indigo-300 to-purple-300" },
                  { name: "React.js", level: "Advanced", color: "from-emerald-300 to-green-300" },
                ],
              },
            ].map((category, index) => (
              <Card
                key={index}
                className="p-6 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-500 group hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/10 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader className="pb-4 px-0">
                  <CardTitle className="flex items-center gap-3 text-lg text-slate-100">
                    <category.icon className="h-6 w-6 text-blue-300 group-hover:scale-110 transition-transform duration-300" />
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-0">
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIndex) => {
                      const percentage = skill.level === "Expert" ? 95 : skill.level === "Advanced" ? 80 : 65;
                      return (
                        <div key={skillIndex} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <span className="text-base font-semibold text-slate-50">{skill.name}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-bold text-slate-100">{skillsVisible ? percentage : 0}%</span>
                              <Badge className={`text-xs bg-gradient-to-r ${skill.color} text-slate-900 font-semibold border-0 px-3 py-1`}>
                                {skill.level}
                              </Badge>
                            </div>
                          </div>
                          <div className="w-full bg-slate-600 rounded-full h-4 overflow-hidden relative">
                            <div
                              className={`h-4 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-[2000ms] ease-out transform origin-left`}
                              style={{
                                width: skillsVisible ? `${percentage}%` : "0%",
                                boxShadow: skillsVisible
                                  ? `0 0 15px ${
                                      skill.color.includes("yellow")
                                        ? "#fbbf24"
                                        : skill.color.includes("blue")
                                          ? "#3b82f6"
                                          : skill.color.includes("emerald")
                                            ? "#10b981"
                                            : skill.color.includes("purple")
                                              ? "#8b5cf6"
                                              : skill.color.includes("indigo")
                                                ? "#6366f1"
                                                : "#06b6d4"
                                    }, 0 0 25px ${
                                      skill.color.includes("yellow")
                                        ? "#f59e0b"
                                        : skill.color.includes("blue")
                                          ? "#0ea5e9"
                                          : skill.color.includes("emerald")
                                            ? "#059669"
                                            : skill.color.includes("purple")
                                              ? "#7c3aed"
                                              : skill.color.includes("indigo")
                                                ? "#4f46e5"
                                                : "#0891b2"
                                    }`
                                  : "none",
                                animationDelay: `${skillIndex * 200}ms`,
                              }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 px-6 animate-on-scroll">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <p className="text-xl text-slate-200 max-w-3xl mx-auto">
              Innovative solutions demonstrating technical excellence and measurable business impact
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-500 overflow-hidden group hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/10 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`h-1 bg-gradient-to-r ${project.gradient}`}></div>
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                ></div>
                <CardHeader className="relative z-10">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 text-slate-100 group-hover:text-blue-200 transition-colors duration-300">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-sm text-slate-300">{project.period}</CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="p-2 hover:bg-slate-600/40 text-slate-300 hover:text-blue-300"
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="View on GitHub">
                        <Github className="h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6 relative z-10">
                  <p className="text-sm text-slate-200 leading-relaxed">{project.description}</p>

                  <div className="grid grid-cols-3 gap-3 py-4 border-y border-slate-600">
                    {project.metrics.map((metric, metricIndex) => (
                      <div key={metricIndex} className="text-center">
                        <div
                          className={`text-lg font-bold bg-gradient-to-r ${project.gradient} bg-clip-text text-transparent`}
                        >
                          {metric.value}
                        </div>
                        <div className="text-xs text-slate-300">{metric.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} className="bg-slate-600/40 text-slate-100 border-slate-500 text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="achievements" className="py-20 px-6 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent drop-shadow-lg">
                Achievements & Certifications
              </span>
            </h2>
            <p className="text-xl text-slate-200">
              Recognition for technical excellence and continuous professional development
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="p-8 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 hover:border-cyan-400/30 hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-3 text-2xl text-slate-100">
                  <Award className="h-8 w-8 text-yellow-300 drop-shadow-lg" />
                  Competition Excellence
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 space-y-6">
                {[
                  {
                    title: "Winner - Codex Fest 2.0 Hackathon",
                    description: "Secured 1st place in the Codex Fest 2.0 Hackathon, competing against top teams with innovative solution",
                    emoji: "🏆",
                    bgColor: "from-yellow-400/10 to-orange-400/10",
                    borderColor: "border-yellow-400/20",
                    textColor: "text-yellow-300",
                    link: "https://www.linkedin.com/posts/priyanshu-sahay_thrilled-to-announce-that-our-team-activity-7242617293560541185-b4_-?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAD7gDhEBpUJZrjOt-R7zi4toBy0DmT5E1SM",
                  },
                  {
                    title: "Top 5 Finalist - Arena Hackathon",
                    description: "Ranked among the top 5 teams in Arena Hackathon, showcasing problem-solving skills and technical expertise",
                    emoji: "🥉",
                    bgColor: "from-blue-400/10 to-teal-400/10",
                    borderColor: "border-blue-400/20",
                    textColor: "text-blue-300",
                  },
                  {
                    title: "CodeChef Rating: 930",
                    description: "Earned CodeChef rating of 930, showcasing proficiency in algorithms and data structures",
                    emoji: "💻",
                    bgColor: "from-indigo-400/10 to-purple-400/10",
                    borderColor: "border-indigo-400/20",
                    textColor: "text-indigo-300",
                  },
                  {
                    title: "Top 50% Academic Ranking",
                    description:
                      "Ranked in the top 50% of students in the S1 list, achieving top 11 positions in Competition Excellence",
                    emoji: "🎓",
                    bgColor: "from-green-400/10 to-emerald-400/10",
                    borderColor: "border-green-400/20",
                    textColor: "text-green-300",
                  },
                ].map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-6 bg-gradient-to-r ${achievement.bgColor} rounded-xl border ${achievement.borderColor} backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300 group`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="text-3xl group-hover:scale-110 transition-transform duration-300">
                          {achievement.emoji}
                        </div>
                        <div className="flex-1">
                          <h4
                            className={`font-bold text-lg ${achievement.textColor} mb-2 group-hover:drop-shadow-lg transition-all duration-300`}
                          >
                            {achievement.title}
                          </h4>
                          <p className="text-sm text-slate-300">{achievement.description}</p>
                        </div>
                      </div>
                      {achievement.link && (
                        <Button
                          variant="ghost"
                          size="sm"
                          asChild
                          className="p-2 hover:bg-slate-600/40 text-slate-300 hover:text-cyan-300 transition-all duration-300"
                        >
                          <a
                            href={achievement.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View Certificate"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="p-8 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 hover:border-cyan-400/30 hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300">
              <CardHeader className="px-0 pt-0">
                <CardTitle className="flex items-center gap-3 text-2xl text-slate-100">
                  <Star className="h-8 w-8 text-cyan-300 drop-shadow-lg" />
                  Professional Certifications
                </CardTitle>
              </CardHeader>
              <CardContent className="px-0 space-y-6">
                {[
                  {
                    title: "Foundations of User Experience (UX) Design",
                    provider: "Google Career Certificates",
                    badge: "UX Design",
                    bgColor: "from-emerald-400/10 to-green-400/10",
                    borderColor: "border-emerald-400/20",
                    textColor: "text-emerald-300",
                    link: "https://www.coursera.org/account/accomplishments/verify/QZMAEXBWDOLF?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
                  },
                  {
                    title: "Start the UX Design Process: Empathize, Define, Ideate",
                    provider: "Google Career Certificates",
                    badge: "Research & Strategy",
                    bgColor: "from-blue-400/10 to-teal-400/10",
                    borderColor: "border-blue-400/20",
                    textColor: "text-blue-300",
                    link: "https://www.coursera.org/account/accomplishments/verify/83QXV17GAV7J?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
                  },
                  {
                    title: "Build Wireframes and Low-Fidelity Prototypes",
                    provider: "Google Career Certificates",
                    badge: "Prototyping",
                    bgColor: "from-indigo-400/10 to-purple-400/10",
                    borderColor: "border-indigo-400/20",
                    textColor: "text-indigo-300",
                    link: "https://www.coursera.org/account/accomplishments/verify/SM7NH1X6FRQF?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
                  },
                  {
                    title: "Build Dynamic User Interfaces (UI) for Websites",
                    provider: "Google Career Certificates",
                    badge: "UI Development",
                    bgColor: "from-orange-400/10 to-red-400/10",
                    borderColor: "border-orange-400/20",
                    textColor: "text-orange-300",
                    link: "https://www.coursera.org/account/accomplishments/verify/YU2KA9KVYVE1?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
                  },
                ].map((cert, index) => (
                  <div
                    key={index}
                    className={`p-6 bg-gradient-to-r ${cert.bgColor} rounded-xl border ${cert.borderColor} backdrop-blur-sm hover:shadow-lg hover:shadow-cyan-400/10 transition-all duration-300 group`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4
                          className={`font-bold text-lg ${cert.textColor} mb-2 group-hover:drop-shadow-lg transition-all duration-300`}
                        >
                          {cert.title}
                        </h4>
                        <p className="text-sm text-slate-300 mb-3">{cert.provider}</p>
                        <Badge
                          className={`bg-gradient-to-r ${cert.bgColor} ${cert.borderColor} ${cert.textColor} border text-xs hover:shadow-lg transition-all duration-300`}
                        >
                          {cert.badge}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                        className="p-2 hover:bg-slate-600/40 text-slate-300 hover:text-cyan-300 transition-all duration-300"
                      >
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" aria-label="View Certificate">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="education" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <p className="text-xl text-slate-200">Academic foundation in computer science</p>
          </div>

          <div className="space-y-8">
            <Card className="p-8 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-300">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-gradient-to-r from-blue-400/15 to-teal-400/15 rounded-xl border border-blue-400/20">
                    <GraduationCap className="h-8 w-8 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-slate-100">Bachelor of Technology</h3>
                    <p className="text-xl font-medium text-blue-300 mb-2">Computer Science and Engineering</p>
                    <p className="text-slate-300">Lovely Professional University, Punjab, India</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className="mb-3 bg-blue-400/10 border-blue-400/20 text-blue-300 px-4 py-2">CGPA: 7.0</Badge>
                  <div className="text-sm text-slate-300">Since August 2022</div>
                </div>
              </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Intermediate",
                  school: "SGD Modern School, Jharkhand, India",
                  period: "April 2020 - March 2022",
                  grade: "65%",
                  color: "blue",
                  gradient: "from-blue-400/15 to-teal-400/15",
                  border: "border-blue-400/20",
                },
              ].map((education, index) => (
                <Card
                  key={index}
                  className="p-6 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-300"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 bg-gradient-to-r ${education.gradient} rounded-lg border ${education.border}`}>
                      <GraduationCap className={`h-6 w-6 text-${education.color}-300`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-100">{education.title}</h4>
                      <p className="text-sm text-slate-300">{education.school}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-300">{education.period}</span>
                    <Badge
                      className={`bg-${education.color}-400/10 border-${education.color}-400/20 text-${education.color}-300`}
                    >
                      {education.grade}
                    </Badge>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-800/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h2>
            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl mx-auto px-4">
              Ready to bring your ideas to life. Let's discuss your next project.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="animate-fade-in-left">
              <Card className="p-6 sm:p-8 bg-slate-700/40 border-slate-600/50 hover:bg-slate-700/60 transition-all duration-300">
                <CardHeader className="px-0 pb-6">
                  <CardTitle className="text-xl sm:text-2xl text-slate-100 mb-4">Let's Connect</CardTitle>
                  <CardDescription className="text-slate-300 text-base">
                    Feel free to reach out for collaborations, opportunities, or just to say hello!
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 space-y-6">
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-600/30 hover:bg-slate-600/50 transition-colors">
                    <Mail className="h-6 w-6 text-cyan-300" />
                    <div>
                      <p className="font-medium text-slate-100">Email</p>
                      <p className="text-sm text-slate-300 break-all">priyanshusahay90@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-600/30 hover:bg-slate-600/50 transition-colors">
                    <Phone className="h-6 w-6 text-cyan-300" />
                    <div>
                      <p className="font-medium text-slate-100">Phone</p>
                      <p className="text-sm text-slate-300">+91-9508611922</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-slate-600/30 hover:bg-slate-600/50 transition-colors">
                    <MapPin className="h-6 w-6 text-cyan-300" />
                    <div>
                      <p className="font-medium text-slate-100">Location</p>
                      <p className="text-sm text-slate-300">Punjab, India</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="animate-fade-in-right">
              <Card className="p-6 sm:p-8 bg-slate-700/40 border-slate-600/50">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-200 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all text-base"
                        placeholder="Your Name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="_replyto"
                        required
                        className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all text-base"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-200 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all text-base"
                      placeholder="Project Discussion"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-200 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      className="w-full px-4 py-3 bg-slate-600/50 border border-slate-500 rounded-lg text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all resize-none text-base"
                      placeholder="Tell me about your project or opportunity..."
                    ></textarea>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 px-6 py-3 text-base shadow-lg shadow-cyan-500/30 border-0 hover:shadow-cyan-400/40 transition-all duration-300"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-slate-700 bg-slate-900">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">
                <span className="bg-gradient-to-r from-blue-300 to-teal-300 bg-clip-text text-transparent">
                  Priyanshu Sahay
                </span>
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                UI/UX Designer passionate about creating user-centered interfaces that drive engagement and conversions through research-backed design decisions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-100">Quick Links</h4>
              <div className="space-y-3">
                {["About", "Experience", "Skills", "Projects", "Contact"].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block text-sm text-slate-300 hover:text-blue-300 transition-colors duration-300"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-slate-100">Connect</h4>
              <div className="flex gap-3">
                {[
                  { href: "https://github.com/Priyanshusahay12222301", icon: Github, label: "GitHub" },
                  { href: "https://www.linkedin.com/in/priyanshu-sahay", icon: Linkedin, label: "LinkedIn" },
                  { href: "mailto:priyanshusahay90@gmail.com", icon: Mail, label: "Email" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="p-3 bg-slate-700/40 rounded-xl hover:bg-slate-600/40 transition-all duration-300 group border border-slate-500"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5 text-slate-300 group-hover:text-blue-300 transition-colors duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t border-slate-700">
            <p className="text-sm text-slate-400">
              © 2025 Priyanshu Sahay. Built with React, Next.js, and modern web technologies.
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-left {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fade-in-right {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes float-delayed {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-fade-in-left {
          animation: fade-in-left 0.8s ease-out forwards;
        }

        .animate-fade-in-right {
          animation: fade-in-right 0.8s ease-out forwards;
        }

        .animate-slide-down {
          animation: slide-down 0.6s ease-out forwards;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }

        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.8s ease-out;
        }

        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  )
}
