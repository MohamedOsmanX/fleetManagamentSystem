import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Truck, MapPin, Shield, DollarSign, Clock, Users, CheckCircle, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
              <Truck className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">FleetTrack</span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                About us
              </Link>
                <Button asChild className="btn-hover">
                <Link href="/signup">Start Free Trial</Link>
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://t4.ftcdn.net/jpg/02/00/54/93/360_F_200549352_wxyBRnlMU4jGS0hcwkbYIZBwL5tNwcIj.jpg"
            alt="Fleet trucks on the road"
            fill
            className="object-cover object-center"
            priority
            sizes="100vw"
          />
        </div>
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/50" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
              Streamline Your Fleet Operations with Smart Technology
            </h1>
            <p className="text-xl text-white/90 mb-8 text-pretty max-w-2xl mx-auto">
              Save costs, track your fleet in real-time, and improve safety with our comprehensive fleet management
              solution designed for Tanzanian logistics companies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 bg-accent text-white hover:bg-accent/90 btn-hover">
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Manage Your Fleet
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed specifically for the challenges of Tanzanian logistics
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border card-hover">
              <CardHeader className="text-center">
                <MapPin className="h-12 w-12 text-primary mb-4 mx-auto" />
                <CardTitle>Real-time Tracking</CardTitle>
                <CardDescription>
                  Monitor your entire fleet on a live map with GPS precision and route optimization
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border card-hover">
              <CardHeader className="text-center">
                <DollarSign className="h-12 w-12 text-primary mb-4 mx-auto" />
                <CardTitle>Cost Management</CardTitle>
                <CardDescription>
                  Track fuel consumption, maintenance costs, and optimize routes to reduce operational expenses
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border card-hover">
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-primary mb-4 mx-auto" />
                <CardTitle>Compliance & Safety</CardTitle>
                <CardDescription>
                  Automated document management, insurance reminders, and driver safety monitoring
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border card-hover">
              <CardHeader className="text-center">
                <Users className="h-12 w-12 text-primary mb-4 mx-auto" />
                <CardTitle>Driver Behavior</CardTitle>
                <CardDescription>
                  Monitor driving patterns, speed, and safety metrics to improve fleet performance
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border card-hover">
              <CardHeader className="text-center">
                <Clock className="h-12 w-12 text-primary mb-4 mx-auto" />
                <CardTitle>Easy Setup</CardTitle>
                <CardDescription>
                  Quick installation with telematics devices and intuitive dashboard setup
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border card-hover">
              <CardHeader className="text-center">
                <Truck className="h-12 w-12 text-primary mb-4 mx-auto" />
                <CardTitle>Fleet Analytics</CardTitle>
                <CardDescription>
                  Detailed reports and insights to make data-driven decisions for your business
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Get Started in 3 Simple Steps</h2>
            <p className="text-xl text-muted-foreground">From setup to full fleet management in minutes</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">Sign Up</h3>
              <p className="text-muted-foreground">
                Create your account and choose your plan. No setup fees, pay only for what you use.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">Connect Vehicles</h3>
              <p className="text-muted-foreground">
                Install our telematics devices in your vehicles. Our team provides full support.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">Manage Everything</h3>
              <p className="text-muted-foreground">
                Access your comprehensive dashboard and start optimizing your fleet operations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Trusted by Leading Logistics Companies
            </h2>
            <p className="text-xl text-muted-foreground">See what our customers say about FleetTrack</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "FleetTrack has revolutionized our operations. We've reduced fuel costs by 25% and improved delivery
                  times significantly."
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="font-semibold">John Mwangi</p>
                    <p className="text-sm text-muted-foreground">CEO, Dar Logistics</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "The real-time tracking and driver monitoring features have made our fleet much safer and more
                  efficient."
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="font-semibold">Sarah Kimani</p>
                    <p className="text-sm text-muted-foreground">Operations Manager, Swift Transport</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Easy to use, great support team, and the pay-as-you-go pricing works perfectly for our growing
                  business."
                </p>
                <div className="flex items-center">
                  <div>
                    <p className="font-semibold">Ahmed Hassan</p>
                    <p className="text-sm text-muted-foreground">Fleet Manager, Coastal Cargo</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Transparent, Pay-As-You-Go Pricing</h2>
            <p className="text-xl text-muted-foreground">No hidden fees. Scale with your business.</p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            <Card className="border-border relative">
              <CardHeader>
                <CardTitle className="text-2xl">Starter</CardTitle>
                <CardDescription>Perfect for small fleets</CardDescription>
                <div className="text-4xl font-bold text-primary">
                  $15<span className="text-lg text-muted-foreground">/vehicle/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Real-time GPS tracking
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Basic reporting
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Mobile app access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Email support
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  Start Free Trial
                </Button>
              </CardContent>
            </Card>

            <Card className="border-primary relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">Most Popular</Badge>
              <CardHeader>
                <CardTitle className="text-2xl">Professional</CardTitle>
                <CardDescription>For growing logistics companies</CardDescription>
                <div className="text-4xl font-bold text-primary">
                  $25<span className="text-lg text-muted-foreground">/vehicle/month</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Everything in Starter
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Advanced analytics
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Driver behavior monitoring
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Compliance management
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3" />
                    Priority support
                  </li>
                </ul>
                <Button className="w-full mt-6">Book a Demo</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Fleet Management?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of Tanzanian logistics companies already saving costs and improving efficiency with
            FleetTrack.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Book a Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Truck className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold">FleetTrack</span>
              </div>
              <p className="text-muted-foreground">
                Empowering Tanzanian logistics companies with smart fleet management technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="#features" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/demo" className="hover:text-foreground transition-colors">
                    Demo
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="hover:text-foreground transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 FleetTrack. All rights reserved. Made in Tanzania 🇹🇿</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
