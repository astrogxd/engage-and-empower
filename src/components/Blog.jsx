// ========== BLOG SECTION ==========
// Shows latest stories and blog posts with expandable functionality

import { useState } from "react";

const Blog = () => {
  // State to track which blog post is expanded
  const [expandedPost, setExpandedPost] = useState(null);

  // ========== BLOG POSTS DATA ==========
  const blogPosts = [
    {
      id: 1,
      title: "The Rise of Youth Innovation in South Africa",
      excerpt:
        "How grassroots movements are transforming education and creating new opportunities for young innovators across underserved communities.",
      date: "2024-01-15",
      author: "Zandi Mbethe",
      image: "/img/events/youth-innovation.jpg",
      category: "Innovation",
      readTime: "5 min read",
      featured: true,
      fullContent: `# The Rise of Youth Innovation in South Africa

How grassroots movements are transforming education and creating new opportunities for young innovators across underserved communities.

## The Landscape of Opportunity

In townships and rural areas across South Africa, a quiet revolution is taking place. Young people, armed with little more than curiosity and determination, are transforming discarded materials into technological solutions, coding applications that address local challenges, and building businesses from the ground up.

## Breaking Down Barriers

The traditional education system often fails to reach these budding innovators. Without access to proper tools, mentorship, or resources, many talented youth never get the chance to develop their skills. But through community-driven initiatives and mobile innovation hubs, we're seeing a new generation take charge of their own learning journey.

## Success Stories

### From Township to Tech Entrepreneur
Meet 18-year-old Liam from Soweto, who taught himself to code using YouTube tutorials and a second-hand laptop. He developed a mobile app that helps small businesses manage inventory and has already onboarded 50 local shops.

### The Robotics Club Revolution
In Khayelitsha, a group of high school students formed a robotics club using donated components. They recently won a national competition and are now mentoring other schools in their community.

## The Future is Bright

As more organizations recognize the potential in these underserved communities, we're seeing increased investment in youth innovation. The results speak for themselves: when given the right tools and opportunities, young South Africans are creating solutions that rival those from well-resourced environments.

## Join the Movement

We believe that talent is universal, but opportunity is not. By supporting youth innovation programs, you're not just donating money – you're investing in the future leaders of South Africa's technology landscape.`,
    },
    {
      id: 2,
      title: "Maker-to-Market: From Classroom to Commerce",
      excerpt:
        "Our unique approach to connecting youth-led prototypes with real market opportunities and industry partners that create sustainable impact.",
      date: "2024-01-08",
      author: "Dr Busisiwe Twala",
      image: "/img/events/maker-market.jpg",
      category: "Entrepreneurship",
      readTime: "7 min read",
      featured: false,
      fullContent: `# Maker-to-Market: From Classroom to Commerce

Our unique approach to connecting youth-led prototypes with real market opportunities and industry partners that create sustainable impact.

## The Gap Between Creation and Commerce

Too often, brilliant ideas and prototypes created by young innovators never make it beyond the classroom or makerspace. The journey from concept to market is filled with challenges that can discourage even the most determined creators.

## Our Four-Step Process

### 1. Ideation and Validation
We help young creators identify real problems in their communities and validate their solutions through user research and market analysis.

### 2. Prototype Development
Using our makerspace resources, youth develop functional prototypes that can be tested and refined based on user feedback.

### 3. Business Development
We provide entrepreneurship training, helping creators develop business models, pricing strategies, and marketing plans.

### 4. Market Integration
Through our industry partnerships, we connect creators with potential customers, retailers, and investors.

## Success Metrics

In the past year alone, our Maker-to-Market program has helped:
- 25 youth-led ventures launch products
- Generate over R500,000 in revenue
- Create 15 part-time jobs for youth
- Secure 3 licensing deals with established companies

## The Ripple Effect

When one young person successfully brings a product to market, it inspires dozens of others in their community. We've seen entire ecosystems of innovation develop around our successful alumni.`,
    },
    {
      id: 3,
      title: "Building the TukaPOD: A Mobile Innovation Revolution",
      excerpt:
        "The story behind our modular makerspace and how it's bringing technology access to communities where opportunity was once impossible.",
      date: "2023-12-20",
      author: "Program Team",
      image: "/img/tukapod.png",
      category: "Technology",
      readTime: "6 min read",
      featured: false,
      fullContent: `# Building the TukaPOD: A Mobile Innovation Revolution

The story behind our modular makerspace and how it's bringing technology access to communities where opportunity was once impossible.

## The Genesis of an Idea

The TukaPOD was born from a simple observation: brilliant young minds existed everywhere, but the resources to nurture them did not. We asked ourselves: what if we could bring the makerspace to the youth, rather than waiting for them to come to us?

## Design Philosophy

### Modularity
Each TukaPOD is designed as a modular system that can be configured for different communities and needs. From basic digital literacy to advanced manufacturing, the space adapts to its environment.

### Mobility
Built on trailer platforms, TukaPODs can travel between schools, community centers, and public spaces, maximizing their impact and reach.

### Sustainability
We use solar power, rainwater harvesting, and locally sourced materials to ensure our operations are environmentally sustainable and community-owned.

## Inside a TukaPOD

A typical TukaPOD includes:
- 3D printing and scanning station
- Electronics and robotics lab
- Computer workstations with design software
- Virtual reality learning zone
- Collaborative workspace
- Small-scale manufacturing tools

## Impact Stories

### The Daveyton Digital Hub
Our first TukaPOD in Daveyton has served over 300 youth in its first six months, with 15 projects moving into production phase.

### The Rural Roadshow
Our mobile unit has visited 12 rural communities, introducing digital fabrication to areas that had never seen a 3D printer before.`,
    },
  ];

  // Separate featured post from regular posts
  const featuredPost = blogPosts.find((post) => post.featured);
  const regularPosts = blogPosts.filter((post) => !post.featured);

  // Function to render blog content with basic markdown support
  const renderBlogContent = (content) => {
    return content.split("\n").map((paragraph, index) => {
      if (paragraph.startsWith("# ")) {
        return (
          <h2
            key={index}
            className="text-2xl font-bold text-[var(--color-navy)] mt-6 mb-4"
          >
            {paragraph.substring(2)}
          </h2>
        );
      } else if (paragraph.startsWith("## ")) {
        return (
          <h3
            key={index}
            className="text-xl font-semibold text-[var(--color-navy)] mt-4 mb-3"
          >
            {paragraph.substring(3)}
          </h3>
        );
      } else if (paragraph.startsWith("### ")) {
        return (
          <h4
            key={index}
            className="text-lg font-semibold text-[var(--color-navy)] mt-3 mb-2"
          >
            {paragraph.substring(4)}
          </h4>
        );
      } else if (paragraph.startsWith("- ")) {
        return (
          <li key={index} className="ml-4 list-disc mb-1">
            {paragraph.substring(2)}
          </li>
        );
      } else if (paragraph.trim() === "") {
        return <br key={index} />;
      } else {
        return (
          <p key={index} className="mb-4 text-gray-700 leading-relaxed">
            {paragraph}
          </p>
        );
      }
    });
  };

  return (
    <section id="blog" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[var(--color-navy)] mb-4 animate-fade-in">
            Latest Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-fade-in animation-delay-200">
            Insights, updates, and inspiration from our journey of empowering
            youth innovation.
          </p>
        </div>

        {/* ========== FEATURED BLOG POST ========== */}
        {featuredPost && (
          <div className="mb-16 animate-fade-in animation-delay-300">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 group">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Featured post image */}
                <div className="h-80 md:h-full relative overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  {/* Fallback if image fails to load */}
                  <div
                    className="absolute inset-0 bg-gradient-to-br from-[var(--color-electric-blue)] to-[var(--color-navy)] hidden items-center justify-center"
                    style={{ display: "none" }}
                  >
                    <span className="text-white text-center p-4 font-semibold">
                      {featuredPost.title}
                    </span>
                  </div>
                  <div className="absolute top-4 left-4 bg-[var(--color-mustard)] text-[var(--color-navy)] px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </div>
                </div>

                {/* Featured post content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center text-gray-500 text-sm mb-4 flex-wrap gap-2">
                    <span>
                      {new Date(featuredPost.date).toLocaleDateString()}
                    </span>
                    <span>•</span>
                    <span>{featuredPost.readTime}</span>
                    <span>•</span>
                    <span className="bg-[var(--color-electric-blue)] text-white px-2 py-1 rounded text-xs">
                      {featuredPost.category}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-navy)] mb-4 leading-tight">
                    {featuredPost.title}
                  </h3>

                  <p className="text-gray-600 mb-6 text-base md:text-lg leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <span className="text-gray-700 font-semibold">
                      {featuredPost.author}
                    </span>
                    <button
                      onClick={() =>
                        setExpandedPost(
                          expandedPost === featuredPost.id
                            ? null
                            : featuredPost.id
                        )
                      }
                      className="text-[var(--color-coral)] font-semibold hover:underline flex items-center transition-all duration-300 hover:scale-105"
                    >
                      {expandedPost === featuredPost.id
                        ? "Show Less"
                        : "Read Full Story"}
                      <span className="ml-2">
                        {expandedPost === featuredPost.id ? "↑" : "→"}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded content for featured post */}
              {expandedPost === featuredPost.id && (
                <div className="border-t border-gray-200 animate-fade-in">
                  <div className="grid lg:grid-cols-2 gap-8 p-8">
                    {/* Full text content */}
                    <div className="prose max-w-none">
                      {renderBlogContent(featuredPost.fullContent)}
                    </div>

                    {/* Additional content or image in expanded view */}
                    <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center">
                      <div className="text-center text-gray-600">
                        <div className="w-16 h-16 bg-[var(--color-electric-blue)] rounded-full flex items-center justify-center mx-auto mb-4">
                          <span className="text-white text-2xl">💡</span>
                        </div>
                        <p className="font-semibold mb-2">
                          Inspiring Innovation
                        </p>
                        <p className="text-sm">
                          This story is part of our mission to empower youth
                          through technology and education.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ========== REGULAR BLOG POSTS GRID ========== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <article
              key={post.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 animate-fade-in group"
              style={{ animationDelay: `${400 + index * 100}ms` }}
            >
              {/* Blog post image */}
              <div className="h-48 w-full relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.style.display = "none";
                    e.target.nextSibling.style.display = "flex";
                  }}
                />
                {/* Fallback if image fails to load */}
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[var(--color-mustard)] to-[var(--color-coral)] hidden items-center justify-center"
                  style={{ display: "none" }}
                >
                  <span className="text-white text-center p-4 text-sm font-semibold">
                    {post.title}
                  </span>
                </div>
                <div className="absolute top-4 left-4 bg-[var(--color-mustard)] text-[var(--color-navy)] px-3 py-1 rounded-full text-sm font-semibold">
                  {post.category}
                </div>
              </div>

              {/* Blog post content */}
              <div className="p-6">
                <div className="flex items-center text-gray-500 text-sm mb-3 flex-wrap gap-2">
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-[var(--color-navy)] mb-3 leading-tight">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3 text-sm leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-gray-700 text-sm font-semibold">
                    {post.author}
                  </span>
                  <button
                    onClick={() =>
                      setExpandedPost(expandedPost === post.id ? null : post.id)
                    }
                    className="text-[var(--color-electric-blue)] font-semibold hover:underline flex items-center text-sm transition-all duration-300 hover:scale-105"
                  >
                    {expandedPost === post.id ? "Show Less" : "Read More"}
                    <span className="ml-1">
                      {expandedPost === post.id ? "↑" : "→"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Expanded content for regular posts */}
              {expandedPost === post.id && (
                <div className="border-t border-gray-200 animate-fade-in">
                  <div className="p-6">
                    <div className="prose max-w-none text-sm">
                      {renderBlogContent(post.fullContent)}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* ========== VIEW ALL BLOG POSTS BUTTON ========== */}
        <div className="text-center mt-12 animate-fade-in animation-delay-700">
          <button className="bg-[var(--color-navy)] text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 hover:scale-105 shadow-lg">
            View All Blog Posts
          </button>
        </div>
      </div>

      {/* Add CSS for animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
          opacity: 0;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-300 {
          animation-delay: 300ms;
        }
        .animation-delay-700 {
          animation-delay: 700ms;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Blog;
