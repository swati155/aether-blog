export const initialPosts = [
  {
    id: "1",
    title: "Designing for the Spatial Web: Beyond the Flat Screen",
    excerpt: "As spatial computing moves into the mainstream, how we design digital canvases is undergoing a foundational shift. Here are the core principles for designing in 3D space.",
    category: "Design",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&h=630&q=80",
    date: "May 28, 2026",
    readTime: "6 min read",
    featured: true,
    author: {
      name: "Marcus Aurelius",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Lead Designer at Aether Labs. Obsessed with the intersection of human-computer interaction, typography, and minimalist interfaces."
    },
    content: `
      <p>The canvas of the digital world is breaking free from the physical borders of our monitors and mobile screens. With the rapid acceleration of spatial computing, we are transitioning from page-based layouts to immersive, contextual environments. This evolution demands a fundamental redesign of visual hierarchy, ergonomics, and interactive micro-animations.</p>
      
      <h3>1. Depth as an Active Attribute</h3>
      <p>In traditional flat design, depth is simulated using drop shadows and layers. In spatial design, depth is physical. Designers must now consider distance from the eyes, Z-index stacking, and the scale of elements based on proximity. Interfaces must feel physical, responding to eye gaze and subtle hand gestures. Objects closer to the user should feel lighter, reflecting environmental lighting, while background elements should be anchoring and stable.</p>

      <blockquote>"Design is not just what it looks like and feels like. Design is how it works in three-dimensional space."</blockquote>

      <h3>2. Ergonomics and Eye Strain</h3>
      <p>Designing for headsets or augmented glasses requires strict attention to human anatomy. Placing vital interactive elements in the extreme corners of a viewport causes severe neck and eye fatigue. Interfaces should reside within a 30-degree field of view from the default gaze point, prioritizing comfort over visual noise. Secondary actions can fade into peripheral views and appear clearly only when focused.</p>

      <h3>3. The New Typography of Light</h3>
      <p>On screens, black text on a white background provides optimal contrast. In spatial environments, light itself is the ink. Since backgrounds are unpredictable, typography must rely on glassmorphic backing panels, high-contrast dynamic text rendering, and responsive weight adjustment depending on the user's ambient light conditions.</p>

      <p>Designing for this spatial web requires us to unlearn the grid rules of print and embrace the fluidity of light and volume. The designers who master this transition today will shape the interfaces of tomorrow.</p>
    `,
    comments: [
      {
        id: "c1",
        author: "Sarah Chen",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
        text: "This is a fantastic write-up! The point about ergonomic field of view is so often ignored in early spatial concepts.",
        date: "May 28, 2026 at 10:15 PM"
      },
      {
        id: "c2",
        author: "Elena Rostova",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
        text: "Using glassmorphism as a baseline contrast layer is brilliant. Looking forward to part 2!",
        date: "May 28, 2026 at 11:30 PM"
      }
    ]
  },
  {
    id: "2",
    title: "Building Resilient APIs: Strategies for Distributed Systems",
    excerpt: "How to handle failure gracefully in microservice architectures using circuit breakers, retries, and intelligent fallback layers.",
    category: "Tech",
    imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    date: "May 25, 2026",
    readTime: "8 min read",
    featured: false,
    author: {
      name: "David Heinemeier",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Systems architect and contributor to core networking standards. Hobbies include building fast compilers and vintage motorcycles."
    },
    content: `
      <p>In distributed systems, failures are a mathematical certainty. A network cable gets unplugged, a database lock hangs, or an upstream service experiences a traffic spike. The goal of a professional engineer is not to prevent failure, but to design systems that fail gracefully without cascading collapses.</p>
      
      <h3>The Circuit Breaker Pattern</h3>
      <p>When an API endpoint is failing repeatedly, sending more requests to it will only worsen the situation. The circuit breaker pattern acts like an electrical fuse. After a threshold of failures is reached, the circuit opens, and all subsequent calls fail immediately without hitting the broken dependency. This gives the downstream system breathing room to recover.</p>
      
      <h3>Idempotent Retries with Exponential Backoff</h3>
      <p>Retrying failed requests can resolve transient issues, but retrying without coordination can create a self-inflicted Denial of Service (DoS) attack, often called the 'thundering herd' problem. Always implement exponential backoff—where the delay between retries increases exponentially—and add random 'jitter' to spread the traffic evenly over time.</p>
    `,
    comments: [
      {
        id: "c3",
        author: "Devon M.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
        text: "The circuit breaker explanation makes it so clear. Simple but powerful concept.",
        date: "May 26, 2026"
      }
    ]
  },
  {
    id: "3",
    title: "The Creative Solopreneur: Building in Public",
    excerpt: "Building a business as a single creator requires transparency, community alignment, and a relentless focus on creating value. Here is our blueprint.",
    category: "Business",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    date: "May 22, 2026",
    readTime: "4 min read",
    featured: false,
    author: {
      name: "Sophia Martinez",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Founder of IndieFlow. Ex-product director turned creator. Writing about the freedom of self-employment and bootstrapped growth."
    },
    content: `
      <p>Building in public has transformed from a quirky Twitter hashtag into a premier growth strategy for modern solopreneurs. By sharing your milestones, challenges, revenues, and even your bugs, you build a level of trust that traditional marketing departments spend millions trying to mimic.</p>
      
      <h3>Trust as the Ultimate Currency</h3>
      <p>Modern consumers are fatigued by polished corporate PR. They crave authenticity. When you share the raw story behind your product—why you chose a specific feature, how you fixed a data leak, or why you lost your first client—you transform customers into brand advocates who are personally invested in your success.</p>
    `,
    comments: []
  },
  {
    id: "4",
    title: "Mastering Creative Focus in a World of Constant Noise",
    excerpt: "Distraction is the default state of the modern workspace. Learn the science of attention control and how to build high-performance creative routines.",
    category: "Lifestyle",
    imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
    date: "May 18, 2026",
    readTime: "5 min read",
    featured: false,
    author: {
      name: "Emma Watson",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Cognitive psychologist and wellness strategist. Investigating the impact of digital architecture on mindfulness and human flourishing."
    },
    content: `
      <p>Our brains did not evolve in an era of push notifications and algorithmically engineered dopamine loops. In the modern creative economy, focus has become a rare superpower. Let's look at the scientific principles that govern how we concentrate and how to reclaim our attention.</p>
      
      <h3>The High Cost of Context Switching</h3>
      <p>Every time you glance at a notification, you pay a cognitive penalty. Research shows it takes an average of 23 minutes and 15 seconds to return to a deep focus state after a single interruption. Doing this multiple times a day keeps your brain in a state of cognitive fragmentation, preventing deep, original thought.</p>
    `,
    comments: [
      {
        id: "c4",
        author: "Julian K.",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=100&h=100&q=80",
        text: "The 23-minute rule is wild but makes complete sense. I've turned off all non-human notifications.",
        date: "May 19, 2026"
      }
    ]
  },
  {
    id: "5",
    title: "Designing Minimalist Interfaces that Breathe",
    excerpt: "Minimalism is not the absence of design; it is the presence of clarity. Explore the functional role of whitespace and contrast.",
    category: "Design",
    imageUrl: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80",
    date: "May 14, 2026",
    readTime: "5 min read",
    featured: false,
    author: {
      name: "Marcus Aurelius",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Lead Designer at Aether Labs. Obsessed with the intersection of human-computer interaction, typography, and minimalist interfaces."
    },
    content: `
      <p>Many people mistake minimalism for removing buttons and coloring everything white. Real minimalism is about cognitive load reduction. Every element on a screen is a demand on the user's attention. If an element does not actively support the primary goal, it is noise.</p>
      
      <h3>Whitespace is Not Empty Space</h3>
      <p>Whitespace is an active design element. It establishes hierarchy, groups related content, and gives the eyes breathing room. When you crowd elements together, the user has to burn energy sorting through the layout. Generous whitespace guides the reader smoothly from one point to the next.</p>
    `,
    comments: []
  },
  {
    id: "6",
    title: "Why We Switched to Vanilla CSS in 2026",
    excerpt: "After years of using CSS-in-JS and Utility CSS frameworks, we returned to vanilla CSS custom properties. Here is why the performance and DX gains were worth it.",
    category: "Tech",
    imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    date: "May 10, 2026",
    readTime: "7 min read",
    featured: false,
    author: {
      name: "David Heinemeier",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      bio: "Systems architect and contributor to core networking standards. Hobbies include building fast compilers and vintage motorcycles."
    },
    content: `
      <p>For the past decade, frontend developers have wrapped CSS in multiple layers of abstraction. While these tools solved scaling issues in 2018, modern CSS has evolved significantly. With CSS variables, grid, subgrid, container queries, and native nesting, the arguments for heavy build-time abstractions are collapsing.</p>
      
      <h3>Native CSS Custom Properties vs JS Variables</h3>
      <p>Native CSS variables are dynamic, reactive, and live in the browser. Changing a single theme variable at the root propagates immediately without recalculating the DOM layout in JavaScript. This translates to incredibly smooth theme transitions and zero runtime bundle cost.</p>
    `,
    comments: [
      {
        id: "c5",
        author: "Marcus Aurelius",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
        text: "Totally agree! Writing standard CSS has felt incredibly refreshing recently, and the load times speak for themselves.",
        date: "May 11, 2026"
      }
    ]
  }
];
