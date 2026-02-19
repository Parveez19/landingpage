import Image from 'next/image';
import { SectionWrapper } from '@/components/SessionWrapper';
import { ServiceCard } from '@/components/ServiceCard';
import { TestimonialCard } from '@/components/TestimonialCard';
import { CTABlock } from '@/components/CTABlock';

// Local image paths - replace with actual images in /public/images/
const heroImage = '/images/hero.webp';
const leadImage = '/images/lead-form-image.webp';

const serviceImages = [
  '/images/residential-interior.webp',
  '/images/villa-interior.webp',
  '/images/modular-kitchen.webp',
  '/images/turnkey-interior.webp',
  '/images/space-planning.webp'
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="hero-shell" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          {/* Left: Content */}
          <div className="hero-content">
            <p className="section-eyebrow">
              Prestige Dream Decor · Luxury Interior Design in Bangalore
            </p>
            <h1 id="hero-heading" className="hero-heading">
              Luxury residential interiors in Bangalore—designed for the way you
              live.
            </h1>
            <p className="section-description">
              If you’re looking for a premium interior designer in Bangalore for
              a 2BHK, 3BHK, villa, or a complete home renovation, we bring
              clarity to every decision—layout, modular kitchen design, storage,
              lighting, materials, and finishes. You get a single, accountable
              design partner and a process built for quality, timelines, and
              zero guesswork—so every decision feels intentional, not rushed.
            </p>
            <p
              className="section-description"
              style={{ fontSize: '0.85rem', maxWidth: '30rem' }}
            >
              Boutique studio. Limited active projects. Every home receives
              senior design attention from first sketch to final styling.
            </p>
            <div className="hero-ctas">
              <a href="#lead" className="btn btn-primary">
                <span>Schedule a free design consultation</span>
              </a>
              <a href="#services" className="btn btn-secondary">
                <span>Explore our services</span>
              </a>
            </div>
            <div className="hero-trust-indicators">
              <div className="hero-trust-item">
                <span className="hero-trust-label">Since 2015</span>
                <span className="hero-trust-value">Bangalore</span>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-label">Residential focus</span>
                <span className="hero-trust-value">Apartments & villas</span>
              </div>
              <div className="hero-trust-item">
                <span className="hero-trust-label">Timeline-driven</span>
                <span className="hero-trust-value">On-time execution</span>
              </div>
            </div>
          </div>
          {/* Right: Hero Image */}
          <div className="hero-image-shell">
            <Image
              src={heroImage}
              alt="Luxury residential interior design in Bangalore"
              fill
              priority
              sizes="(min-width: 900px) 50vw, 100vw"
              style={{ objectFit: 'cover' }}
              quality={90}
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <SectionWrapper
        id="services"
        eyebrow="Residential interior design services"
        title="Luxury interiors, modular kitchens, villas, and turnkey execution—under one roof."
        description="Prestige Dream Decor designs premium home interiors in Bangalore with a strong focus on function, proportion, and finish quality. Choose standalone design support or a complete turnkey interior solution from concept to handover."
      >
        <div className="grid grid-3">
          <ServiceCard
            image={serviceImages[0]}
            title="Residential interior design (2BHK / 3BHK / 4BHK)"
            description="A well-designed apartment should feel effortless: storage where you need it, circulation that stays uncluttered, and a layout that supports weekday routines and weekend hosting. We design living, bedrooms, wardrobes, and TV units with a premium, minimal aesthetic that still feels warm."
            alt="Luxury living room interior design in Bangalore"
          />
          <ServiceCard
            image={serviceImages[1]}
            title="Villa interior design in Bangalore"
            description="Villas need more than beautiful rooms—they need a cohesive story across floors. We plan zoning, double-height moments, statement staircases, and intimate corners so the home feels considered, not cavernous. Materials and lighting are specified to look luxurious in daylight and dramatic at night."
            alt="Premium villa interior design Bangalore"
          />
          <ServiceCard
            image={serviceImages[2]}
            title="Modular kitchen design & utility planning"
            description="We design modular kitchens around how you cook: workflow triangles, pantry strategy, appliance integration, counter depth, and easy maintenance. Expect clean lines, refined finishes, and durable detailing—plus utility areas planned for Indian homes (laundry, dry balcony, and high-use storage)."
            alt="Modular kitchen design project in Bangalore"
          />
          <ServiceCard
            image={serviceImages[3]}
            title="Turnkey interior solutions (design + execution)"
            alt="Turnkey interior solutions Bangalore - complete home design"
            description="If you want a single team to handle the entire interior journey, our turnkey interior solution covers design, budgeting, vendor coordination, on-site supervision, and quality checks. You get a defined scope, itemised costing, milestone-based tracking, and a handover that feels finished—not “almost done.”"
          />
          <ServiceCard
            image={serviceImages[4]}
            title="Space planning, lighting & material selection"
            description="Luxury is often the invisible work: correct proportions, layered lighting, and finishes that feel tactile and timeless. We help you choose materials that elevate the look—veneers, laminates, fabrics, stones, and paints—then build a complete lighting plan that flatters the space and the people in it."
            alt="Luxury bedroom interior design with premium lighting in Bangalore"
          />
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper
        id="process"
        eyebrow="Our interior design process"
        title="A premium process built for clarity, timelines, and finish quality."
        description="Good design is decisions made early—not fixes made late. Our process keeps scope, materials, and expectations aligned so your Bangalore home is executed smoothly and looks exactly as approved."
      >
        <div className="process-grid">
          {[
            {
              label: 'Step 01',
              title: 'Design consultation & brief',
              body: 'We start with a focused conversation about your home: lifestyle, priorities, constraints, and the level of luxury you prefer. You’ll get a clear recommendation on what to do first—layout, modular kitchen, storage, or full-home interiors—so the project begins with direction, not browsing.'
            },
            {
              label: 'Step 02',
              title: 'Concept design, 3D visuals & material palette',
              body: 'We translate your brief into a cohesive design language and present it with realistic 3D views. This includes key elevations, storage planning, modular kitchen detailing, and a curated palette of finishes. You approve the look before execution begins—so there are no “on-site surprises.”'
            },
            {
              label: 'Step 03',
              title: 'Itemised costing, timelines & planning',
              body: 'You receive an itemised scope and costing so you know where your investment goes. We align procurement and site schedules, confirm measurements, and lock the execution plan. This is the stage where delays are prevented—through planning, not promises.'
            },
            {
              label: 'Step 04',
              title: 'Turnkey execution, quality checks & handover',
              body: 'From civil changes to carpentry, modular kitchen installation, lighting, and final styling—we coordinate delivery and oversee workmanship quality. Before handover, we do snagging and finishing checks so your home is ready to live in, photograph, and host in.'
            }
          ].map((step) => (
            <article
              key={step.label}
              className="card"
              style={{ padding: '1.3rem 1.4rem' }}
            >
              <div className="stack-md">
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '999px',
                    border: '1px solid #d8cebf',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#8a7c6e'
                  }}
                >
                  {step.label.replace('Step ', '')}
                </div>
                <div className="stack-sm">
                  <h3
                    style={{
                      fontSize: '1rem',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {step.body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </SectionWrapper>

      {/* Testimonials */}
      <SectionWrapper
        id="stories"
        eyebrow="Client feedback"
        title="What Bangalore homeowners value about working with us."
        description="These are representative excerpts from client feedback. If you’d like references or a walkthrough of comparable projects, we’ll share what’s relevant during the consultation."
      >
        <div className="testimonial-grid">
          <TestimonialCard
            name="Homeowner"
            location="Whitefield, Bangalore"
            quote="We wanted a luxury interior without a showroom feel. The design was calm and minimal, but not cold—storage was planned where we actually needed it, and the lighting changed the home completely. The biggest difference was clarity: we always knew what was being done and why."
            meta="Residential interior design · Living + bedrooms + wardrobes"
          />
          <TestimonialCard
            name="Villa owner"
            location="Sarjapur Road, Bangalore"
            quote="Our villa felt large but disconnected. The team reworked the zoning so every floor had a purpose, and the finishes were chosen to feel premium without being flashy. The final result is cohesive—guests notice the quality, and day-to-day living feels easier."
            meta="Villa interiors · Space planning · Materials + lighting"
          />
          <TestimonialCard
            name="Apartment owner"
            location="Indiranagar, Bangalore"
            quote="The modular kitchen design was the highlight—workflow, storage, and appliance integration were planned thoughtfully, and the finishes look expensive while still being practical. We finally have a kitchen that supports daily cooking and still looks clean when guests walk in."
            meta="Modular kitchen design · Utility planning · Storage strategy"
          />
          <TestimonialCard
            name="Working couple"
            location="Koramangala, Bangalore"
            quote="We chose a turnkey interior solution because we couldn’t be on-site every day. The planning and coordination were solid, and quality checks were visible in the finishing. The home felt complete at handover—no loose ends, no constant follow-ups."
            meta="Turnkey interior solutions · End-to-end coordination"
          />
        </div>
      </SectionWrapper>

      {/* Lead / form */}
      <SectionWrapper
        id="lead"
        eyebrow="Book your design consultation"
        title="Tell us about your home. We’ll respond with clarity—not pressure."
        description="Share a few details and we’ll get back with the right next step for your project—whether that’s luxury residential interiors, modular kitchen design, villa interiors, or a complete turnkey interior solution in Bangalore."
      >
        <div className="form-grid">
          <form className="card stack-md" style={{ padding: '1.6rem 1.7rem' }}>
            <div className="stack-md">
              <div className="field-stack">
                <label className="field-label" htmlFor="name">
                  Full name
                </label>
                <input
                  id="name"
                  className="input"
                  placeholder="Your name"
                />
              </div>
              <div className="field-stack">
                <label className="field-label" htmlFor="phone">
                  WhatsApp number
                </label>
                <input
                  id="phone"
                  className="input"
                  placeholder="+91 98xxxxxxxx"
                />
              </div>
              <div className="field-stack">
                <label className="field-label" htmlFor="type">
                  Project type
                </label>
                <input
                  id="type"
                  className="input"
                  placeholder="3BHK apartment, villa, modular kitchen, turnkey…"
                />
              </div>
              <div className="field-stack">
                <label className="field-label" htmlFor="note">
                  What’s most important to you? (optional)
                </label>
                <textarea
                  id="note"
                  className="textarea"
                  placeholder="Locality, rooms in scope, move-in date, style preferences, and any constraints. The more context you share, the more precise our recommendations can be."
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              <span>Request a call back</span>
            </button>
            <p
              className="text-muted"
              style={{ fontSize: '0.8rem', fontStyle: 'italic' }}
            >
              No spam. No aggressive follow-ups. Your details are used only to
              contact you about your interior design enquiry.
            </p>
          </form>

          <div className="lead-image-shell">
            <Image
              src={leadImage}
              alt="Premium villa interior design Bangalore with luxury finishes"
              fill
              sizes="(min-width: 900px) 48vw, 100vw"
              style={{ objectFit: 'cover' }}
              quality={85}
            />
            <div className="lead-image-overlay" />
            <div className="lead-caption">
              <h3>Luxury interiors are built on decisions you don’t regret.</h3>
              <p>
                We keep the process calm and structured: clear scope, refined
                design, and the right materials—so your Bangalore home feels
                premium for years, not just at handover.
              </p>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* Final CTA */}
      <CTABlock
        eyebrow="Ready when you are"
        title="Luxury interior design in Bangalore starts with one clear conversation."
        description="Tell us what you’re building—apartment interiors, a modular kitchen, villa interiors, or a full turnkey project. We’ll guide you on scope, approach, and next steps with complete clarity."
        primaryAction={
          <a href="#lead" className="btn btn-primary">
            <span>Book a consultation</span>
          </a>
        }
        secondaryAction={
          <a
            href="https://wa.me/918000000000"
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <span>WhatsApp us for a quick estimate</span>
          </a>
        }
      />

      <footer>
        <div className="container">
          <p>
            © 2025 Prestige Dream Decor · Luxury Residential Interior Design ·
            Bangalore
          </p>
        </div>
      </footer>
    </main>
  );
}

