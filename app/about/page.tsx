import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Truck, MapPin, Users, Target, Heart, Globe, Mail, Phone, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Truck className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">FleetTrack</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="/#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-foreground font-medium">
                About us
              </Link>
              <Button asChild>
                <Link href="/signup">Start Free Trial</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>


      {/* Our Story */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-xl text-muted-foreground">
                Born from the challenges we witnessed in Tanzania's logistics sector
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Why We Built FleetTrack</h3>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    In 2023, we witnessed firsthand the challenges facing Tanzanian logistics companies: inefficient
                    route planning, high fuel costs, lack of real-time visibility, and difficulty maintaining compliance
                    with regulations.
                  </p>
                  <p>
                    Traditional fleet management solutions were either too expensive, too complex, or simply not
                    designed for the unique challenges of operating in Tanzania's diverse terrain and infrastructure.
                  </p>
                  <p>
                    We knew there had to be a better way. So we set out to build a solution that would be affordable,
                    easy to use, and specifically tailored to the needs of Tanzanian logistics companies.
                  </p>
                </div>
              </div>
              <div className="bg-primary/10 p-8 rounded-lg">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Local Focus</h4>
                      <p className="text-sm text-muted-foreground">Built for Tanzanian roads and regulations</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                      <Heart className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Affordable</h4>
                      <p className="text-sm text-muted-foreground">Pay-as-you-go pricing that scales with you</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                      <Globe className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold">Global Standards</h4>
                      <p className="text-sm text-muted-foreground">World-class technology, local expertise</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="border-border">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mb-4">
                    <Target className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower Tanzanian logistics companies with intelligent fleet management technology that reduces
                    costs, improves efficiency, and enhances safety. We believe that by providing accessible,
                    world-class tools, we can help grow Tanzania's logistics sector and contribute to the country's
                    economic development.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardHeader>
                  <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mb-4">
                    <Globe className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the leading fleet management platform in East Africa, starting with Tanzania and expanding
                    across the region. We envision a future where every logistics company, regardless of size, has
                    access to the technology they need to compete globally while serving their local communities.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
              <p className="text-xl text-muted-foreground">The people behind FleetTrack's mission</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-border text-center">
                <CardContent className="pt-6">
                  <div className="w-24 h-24 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    AM
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Ahmed Mwalimu</h3>
                  <p className="text-primary font-medium mb-3">Co-Founder & CEO</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Former logistics operations manager with 8 years of experience in the Tanzanian transport industry.
                    Ahmed understands the daily challenges fleet managers face and drives our product vision.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border text-center">
                <CardContent className="pt-6">
                  <div className="w-24 h-24 bg-accent text-accent-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    SK
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Sarah Kimani</h3>
                  <p className="text-primary font-medium mb-3">Co-Founder & CTO</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Software engineer with expertise in IoT and real-time systems. Sarah leads our technical development
                    and ensures FleetTrack delivers reliable, scalable solutions for our customers.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Local Focus */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Tanzania First, Global Ready</h2>
            <p className="text-xl text-muted-foreground mb-12 text-pretty">
              While we're focused on serving Tanzanian logistics companies today, we're building FleetTrack with global
              standards and scalability in mind.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Local Expertise</h3>
                <p className="text-muted-foreground text-sm">
                  Deep understanding of Tanzanian roads, regulations, and business practices
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Community Support</h3>
                <p className="text-muted-foreground text-sm">
                  Local customer support team that understands your business challenges
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Global Standards</h3>
                <p className="text-muted-foreground text-sm">
                  Built with international best practices and security standards
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get in Touch</h2>
              <p className="text-xl text-muted-foreground">
                We'd love to hear from you and learn about your fleet management challenges
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">hello@fleettrack.co.tz</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">+255 123 456 789</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="text-muted-foreground">Dar es Salaam, Tanzania</span>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="font-semibold mb-4">Business Hours</h4>
                  <div className="text-muted-foreground space-y-1">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM EAT</p>
                    <p>Saturday: 9:00 AM - 2:00 PM EAT</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Send us a message
                  </CardTitle>
                  <CardDescription>Have questions? We're here to help you get started with FleetTrack.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="John" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Doe" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="john@company.com" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="company">Company</Label>
                      <Input id="company" placeholder="Your company name" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="Tell us about your fleet management needs..." rows={4} />
                    </div>

                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Truck className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">FleetTrack</span>
              </div>
              <p className="text-background/80">
                Empowering Tanzanian logistics companies with smart fleet management technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-background/80">
                <li>
                  <Link href="/#features" className="hover:text-background transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/#pricing" className="hover:text-background transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/demo" className="hover:text-background transition-colors">
                    Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-background/80">
                <li>
                  <Link href="/about" className="hover:text-background transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-background transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-background transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-background/80">
                <li>
                  <Link href="/privacy" className="hover:text-background transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-background transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/80">
            <p>&copy; 2024 FleetTrack. All rights reserved. Made in Tanzania 🇹🇿</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
