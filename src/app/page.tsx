"use client";

import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Award, Globe, MapPin, Users } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="small"
      sizing="mediumLarge"
      background="blurBottom"
      cardStyle="glass-depth"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Our Coffee", id: "features" },
            { name: "Locations", id: "metrics" },
            { name: "Contact", id: "contact" }
          ]}
          button={{ text: "Order Your Coffee", href: "contact" }}
          brandName="Seattle Coffee"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCarouselLogo
          logoText="SEATTLE COFFEE"
          description="Seattle Coffee isn't just caffeine—it's the reason mornings exist. Smooth espresso, friendly baristas, and coffee so good it might ruin every other coffee for you."
          buttons={[
            { text: "Order Your Coffee", href: "contact" },
            { text: "Find a Location", href: "metrics" }
          ]}
          slides={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/man-enjoying-cup-hot-coffee-cafe_53876-88441.jpg",              imageAlt: "Espresso with latte art"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/coffee-beans-glass-jar-black-background-closeup-selective-focus-vertical-frame-roasting-preparing-coffee-vertical-frame_166373-2289.jpg",              imageAlt: "Premium roasted coffee beans"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/closeup-green-cup-with-coffee-female-hands_169016-23917.jpg",              imageAlt: "Morning coffee ritual"
            }
          ]}
          autoplayDelay={5000}
          showDimOverlay={true}
          ariaLabel="Hero section with coffee carousel"
        />
      </div>

      <div id="about" data-section="about">
        <MediaAbout
          title="Crafted with Passion, Served with Heart"
          description="Seattle Coffee was born from a love of specialty coffee and a commitment to community. We source the finest beans from ethical growers worldwide, roast them with precision, and serve them with genuine care. Every cup tells a story—of the farmer, the roaster, the barista, and you."
          tag="Our Story"
          imageSrc="http://img.b2bpic.net/free-photo/bar-concept-with-barman-making-coffee_23-2147798030.jpg"
          imageAlt="Seattle Coffee shop interior with baristas"
          buttons={[
            { text: "Learn More", href: "features" }
          ]}
          useInvertedBackground={false}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySeven
          title="The Seattle Coffee Experience"
          description="Discover what makes our coffee special—from bean to cup"
          tag="Our Craft"
          features={[
            {
              id: "1",              title: "Premium Espresso",              description: "Hand-pulled shots using our signature blend, extracted to perfection with microfoam that melts on your tongue.",              imageSrc: "http://img.b2bpic.net/free-photo/man-hands-working-with-coffee-machine-restaurant-close-up-barista-hands-preparing-making-coffee-coffee-shop_574295-514.jpg",              imageAlt: "Espresso machine pulling perfect shot"
            },
            {
              id: "2",              title: "Artisan Roasting",              description: "Small-batch roasted daily using sustainable methods. We honor each bean's unique origin and flavor profile.",              imageSrc: "http://img.b2bpic.net/free-photo/tattooed-barista-hand-holds-raw-green-coffee-beans-from-white-plastic-basket-cotton-bags-europalet-warehouse_346278-886.jpg",              imageAlt: "Coffee beans being roasted to perfection"
            },
            {
              id: "3",              title: "Community Hub",              description: "More than a coffee shop—a gathering place where connections brew as rich as our espresso.",              imageSrc: "http://img.b2bpic.net/free-photo/team-young-colleagues-having-meeting-cafe_273609-16250.jpg",              imageAlt: "Coffee community gathered together"
            },
            {
              id: "4",              title: "Welcoming Ambiance",              description: "Warm, inviting spaces designed for work, study, or simply savoring the moment with friends.",              imageSrc: "http://img.b2bpic.net/free-photo/woman-works-cafe-evening_1153-3549.jpg",              imageAlt: "Cozy cafe ambiance and seating"
            }
          ]}
          gridVariant="four-items-2x2-equal-grid"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="Growing Together"
          description="Seattle Coffee by the numbers—rooted in quality and community"
          tag="Our Impact"
          metrics={[
            { id: "1", icon: MapPin, title: "Locations", value: "7" },
            { id: "2", icon: Users, title: "Regular Guests", value: "12K+" },
            { id: "3", icon: Award, title: "Years of Excellence", value: "8" },
            { id: "4", icon: Globe, title: "Origins Sourced", value: "15+" }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTen
          title="Loved by Our Community"
          description="Hear from the people who make Seattle Coffee part of their daily ritual"
          tag="Testimonials"
          testimonials={[
            {
              id: "1",              title: "My Third Place Sanctuary",              quote: "Seattle Coffee isn't just where I get my morning fuel—it's where I meet friends, work on projects, and feel part of a real community. The baristas know my name and my order. That personal touch is everything.",              name: "Sarah Chen",              role: "Freelance Designer",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-man-drinking-coffee-smiling-looking-camera-closeup_657883-686.jpg",              imageAlt: "Sarah Chen"
            },
            {
              id: "2",              title: "Espresso Perfection",              quote: "As someone who spent three years in Italy, I can honestly say Seattle Coffee serves the best espresso in the Pacific Northwest. The quality is uncompromising and the passion is genuine.",              name: "Marco Rossi",              role: "Coffee Connoisseur",              imageSrc: "http://img.b2bpic.net/free-photo/coffee-break_1098-14791.jpg",              imageAlt: "Marco Rossi"
            },
            {
              id: "3",              title: "Supporting Local, Supporting Values",              quote: "I love that Seattle Coffee sources ethically and supports local farmers. Knowing my coffee purchase makes a real difference in the world makes every sip taste better.",              name: "Jessica Wong",              role: "Sustainability Advocate",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1",              imageAlt: "Jessica Wong"
            },
            {
              id: "4",              title: "More Than Coffee",              quote: "The team at Seattle Coffee genuinely cares about their craft and their customers. It's that rare place where you can be a regular or a first-timer and feel equally welcome.",              name: "David Martinez",              role: "Local Business Owner",              imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17869.jpg",              imageAlt: "David Martinez"
            },
            {
              id: "5",              title: "Changed My Morning Routine",              quote: "Since discovering Seattle Coffee, my mornings have transformed. The ritual of getting my daily brew has become a cherished part of my day. Highly addictive in the best way!",              name: "Amanda Lee",              role: "Marketing Executive",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-homosexual-man-official-suit-looking-camera-close-up-shot-happy-gay-getting-dressed-wedding-ceremony-standing-hotel-room-with-his-partner-background-love-emotion-concept_74855-22675.jpg",              imageAlt: "Amanda Lee"
            },
            {
              id: "6",              title: "A Coffee Education",              quote: "The baristas actually teach me about coffee origins and brewing methods. I've learned more about coffee here than anywhere else. That expertise elevates the entire experience.",              name: "Robert Thompson",              role: "Tech Professional",              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2",              imageAlt: "Robert Thompson"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
        />
      </div>

      <div id="socialproof" data-section="socialproof">
        <SocialProofOne
          title="Trusted by Coffee Professionals"
          description="Seattle Coffee is recognized and endorsed by leading coffee organizations and certification bodies worldwide"
          tag="Partners & Certifications"
          names={[
            "Barista Academy",            "Specialty Coffee Association",            "Local Roasters Guild",            "Fair Trade Certified",            "Organic Coffee Alliance",            "Seattle Chamber of Commerce",            "Coffee Excellence Award"
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to experience Seattle Coffee? Visit us at one of our seven locations across the Pacific Northwest, or reach out to learn about wholesale and catering options."
          animationType="entrance-slide"
          buttons={[
            { text: "Find Your Location", href: "metrics" },
            { text: "Get in Touch", href: "contact" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Seattle Coffee"
          copyrightText="© 2025 | Seattle Coffee Co. All rights reserved."
          columns={[
            {
              title: "Locations",              items: [
                { label: "Capitol Hill", href: "#" },
                { label: "Downtown", href: "#" },
                { label: "Ballard", href: "#" },
                { label: "University District", href: "#" }
              ]
            },
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Our Story", href: "#about" },
                { label: "Careers", href: "#" },
                { label: "Press", href: "#" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Contact", href: "#contact" },
                { label: "Newsletter", href: "#" },
                { label: "Wholesale", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}