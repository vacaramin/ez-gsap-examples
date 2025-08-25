import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const projects = [
  {
    id: 1,
    title: "Neural Network Visualizer",
    subtitle: "AI/ML Research Platform",
    description: "Interactive visualization of neural network architectures with real-time training data and performance metrics.",
    details: "Built with TensorFlow.js and Three.js, this platform allows researchers to visualize complex neural network structures in 3D space, monitor training progress, and analyze model performance in real-time.",
    tech: ["TensorFlow", "Three.js", "WebGL", "Python"],
    color: "from-purple-600 to-blue-600",
    bgColor: "bg-gradient-to-br from-purple-50 to-blue-50",
    textColor: "text-purple-900",
    accentColor: "text-purple-600"
  },
  {
    id: 2,
    title: "Quantum Dashboard",
    subtitle: "Research Computing Interface",
    description: "Real-time monitoring system for quantum computing experiments with advanced simulation capabilities.",
    details: "A comprehensive dashboard for quantum researchers featuring real-time qubit state visualization, error correction monitoring, and quantum algorithm simulation with support for multiple quantum hardware backends.",
    tech: ["Qiskit", "React", "D3.js", "WebSocket"],
    color: "from-cyan-600 to-teal-600",
    bgColor: "bg-gradient-to-br from-cyan-50 to-teal-50",
    textColor: "text-cyan-900",
    accentColor: "text-cyan-600"
  },
  {
    id: 3,
    title: "AR Fashion Studio",
    subtitle: "Virtual Try-On Experience",
    description: "Augmented reality platform for virtual fashion design and immersive try-on experiences.",
    details: "Revolutionary AR application that combines computer vision with 3D modeling to provide realistic virtual try-on experiences. Features include body tracking, fabric simulation, and social sharing capabilities.",
    tech: ["Unity", "ARCore", "C#", "Computer Vision"],
    color: "from-pink-600 to-rose-600",
    bgColor: "bg-gradient-to-br from-pink-50 to-rose-50",
    textColor: "text-pink-900",
    accentColor: "text-pink-600"
  },
  {
    id: 4,
    title: "Blockchain Analytics",
    subtitle: "DeFi Trading Platform",
    description: "Advanced analytics platform for cryptocurrency trading with real-time market insights.",
    details: "Sophisticated trading platform with AI-powered market analysis, automated trading strategies, portfolio optimization, and comprehensive risk management tools for both retail and institutional traders.",
    tech: ["Web3.js", "Node.js", "GraphQL", "MongoDB"],
    color: "from-amber-600 to-orange-600",
    bgColor: "bg-gradient-to-br from-amber-50 to-orange-50",
    textColor: "text-amber-900",
    accentColor: "text-amber-600"
  },
  {
    id: 5,
    title: "Space Mission Control",
    subtitle: "Satellite Operations Hub",
    description: "Mission control interface for satellite operations and deep space exploration data analysis.",
    details: "Advanced mission control system featuring real-time satellite tracking, telemetry analysis, mission planning tools, and integration with NASA APIs for comprehensive space mission management.",
    tech: ["React", "Three.js", "NASA APIs", "WebGL"],
    color: "from-indigo-600 to-purple-600",
    bgColor: "bg-gradient-to-br from-indigo-50 to-purple-50",
    textColor: "text-indigo-900",
    accentColor: "text-indigo-600"
  },
  {
    id: 6,
    title: "Biometric Security",
    subtitle: "Multi-Modal Authentication",
    description: "Next-generation biometric authentication system with facial recognition and behavioral analysis.",
    details: "Enterprise-grade security system combining multiple biometric modalities including facial recognition, fingerprint scanning, voice recognition, and behavioral biometrics for maximum security.",
    tech: ["OpenCV", "TensorFlow", "Python", "FastAPI"],
    color: "from-emerald-600 to-green-600",
    bgColor: "bg-gradient-to-br from-emerald-50 to-green-50",
    textColor: "text-emerald-900",
    accentColor: "text-emerald-600"
  }
];

export default function Projects() {
  const container = useRef();
  const projectsContainer = useRef();

  useGSAP(() => {
    const projects = gsap.utils.toArray('.project-page');
    
    // Create horizontal scroll animation
    const totalWidth = projects.length * window.innerWidth;
    
    gsap.set(projectsContainer.current, {
      width: totalWidth,
      display: 'flex'
    });

    // Set up each project page
    projects.forEach((project, index) => {
      gsap.set(project, {
        width: window.innerWidth,
        height: '100vh',
        position: 'relative'
      });
    });

    // Create the main scroll animation
    const scrollTween = gsap.to(projectsContainer.current, {
      x: () => -(totalWidth - window.innerWidth),
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: () => `+=${totalWidth - window.innerWidth}`,
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    // Animate individual project elements
    projects.forEach((project, index) => {
      const title = project.querySelector('.project-title');
      const subtitle = project.querySelector('.project-subtitle');
      const description = project.querySelector('.project-description');
      const details = project.querySelector('.project-details');
      const tech = project.querySelector('.project-tech');
      const visual = project.querySelector('.project-visual');

      // Create timeline for this project
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: project,
          start: "left 80%",
          end: "right 20%",
          scrub: 1,
          containerAnimation: scrollTween
        }
      });

      // Animate elements in sequence
      tl.fromTo([title, subtitle], {
        y: 100,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power2.out"
      })
      .fromTo(description, {
        y: 50,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.5")
      .fromTo(details, {
        y: 30,
        opacity: 0
      }, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.3")
      .fromTo(tech.children, {
        scale: 0,
        opacity: 0
      }, {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)"
      }, "-=0.2")
      .fromTo(visual, {
        scale: 0.8,
        opacity: 0,
        rotationY: 15
      }, {
        scale: 1,
        opacity: 1,
        rotationY: 0,
        duration: 1.2,
        ease: "power2.out"
      }, "-=1");

      // Paper curl effect on edges
      const paperCurl = project.querySelector('.paper-curl');
      gsap.set(paperCurl, {
        scaleX: 0,
        transformOrigin: "right center"
      });

      gsap.to(paperCurl, {
        scaleX: 1,
        duration: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: project,
          start: "left 60%",
          end: "left 40%",
          scrub: true,
          containerAnimation: scrollTween
        }
      });
    });

    // Progress indicator
    gsap.to('.progress-bar', {
      scaleX: 1,
      transformOrigin: "left center",
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: () => `+=${totalWidth - window.innerWidth}`,
        scrub: true
      }
    });

  }, { scope: container });

  return (
    <div ref={container} className="overflow-hidden">
      {/* Progress indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200 z-50">
        <div className="progress-bar h-full bg-gradient-to-r from-blue-500 to-purple-500 scale-x-0"></div>
      </div>

      {/* Project counter */}
      <div className="fixed top-8 right-8 z-40 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold text-gray-700">
        <span className="project-counter">1</span> / {projects.length}
      </div>

      <div ref={projectsContainer} className="flex">
        {projects.map((project, index) => (
          <div key={project.id} className={`project-page ${project.bgColor} relative overflow-hidden`}>
            {/* Paper curl effect */}
            <div className="paper-curl absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-black/10 to-transparent"></div>
            
            {/* Paper texture overlay */}
            <div className="absolute inset-0 opacity-30" 
                 style={{
                   backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                 }}>
            </div>

            <div className="relative z-10 h-full flex">
              {/* Content Section */}
              <div className="flex-1 flex items-center justify-center p-16">
                <div className="max-w-2xl">
                  <div className="mb-8">
                    <h1 className={`project-title text-6xl md:text-7xl font-bold ${project.textColor} mb-4 leading-tight`}>
                      {project.title}
                    </h1>
                    <h2 className={`project-subtitle text-2xl md:text-3xl ${project.accentColor} font-light mb-6`}>
                      {project.subtitle}
                    </h2>
                  </div>

                  <p className={`project-description text-xl md:text-2xl ${project.textColor} mb-6 leading-relaxed font-light`}>
                    {project.description}
                  </p>

                  <p className={`project-details text-base md:text-lg ${project.textColor} opacity-80 mb-8 leading-relaxed`}>
                    {project.details}
                  </p>

                  <div className="project-tech flex flex-wrap gap-3">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className={`inline-block px-4 py-2 bg-white/80 backdrop-blur-sm ${project.textColor} rounded-full text-sm font-semibold shadow-lg`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Section */}
              <div className="flex-1 flex items-center justify-center p-16">
                <div className={`project-visual w-full max-w-md h-96 bg-gradient-to-br ${project.color} rounded-3xl shadow-2xl flex items-center justify-center text-white text-8xl transform rotate-3 hover:rotate-0 transition-transform duration-500`}>
                  <div className="text-center">
                    <div className="text-6xl mb-4">
                      {index === 0 && '🧠'}
                      {index === 1 && '⚛️'}
                      {index === 2 && '👗'}
                      {index === 3 && '₿'}
                      {index === 4 && '🚀'}
                      {index === 5 && '🔐'}
                    </div>
                    <div className="text-lg font-light opacity-90">
                      Project {index + 1}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Page number */}
            <div className="absolute bottom-8 left-8 text-2xl font-bold text-gray-400">
              0{index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}