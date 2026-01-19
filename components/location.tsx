'use client'

import { MapPin, Clock, Phone } from 'lucide-react'

export default function Location() {
  return (
    <section id="location" className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Visit Us
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-secondary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Info Section */}
          <div className="space-y-8">
            {/* Address */}
            <div className="group p-4 rounded-lg hover:bg-muted/50 transition-all duration-300 animate-slide-in-left cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <MapPin className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Location
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    123 Culinary Lane<br />
                    Manhattan, New York 10001<br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="group p-4 rounded-lg hover:bg-muted/50 transition-all duration-300 animate-slide-in-left cursor-pointer" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                  <Clock className="w-6 h-6 text-secondary group-hover:text-secondary-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Hours
                  </h3>
                  <div className="text-muted-foreground space-y-1">
                    <div>Monday - Thursday: 5:00 PM - 11:00 PM</div>
                    <div>Friday - Saturday: 5:00 PM - 12:00 AM</div>
                    <div>Sunday: 5:00 PM - 10:00 PM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="group p-4 rounded-lg hover:bg-muted/50 transition-all duration-300 animate-slide-in-left cursor-pointer" style={{ animationDelay: '0.2s' }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                  <Phone className="w-6 h-6 text-accent group-hover:text-accent-foreground transition-colors" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                    Contact
                  </h3>
                  <p className="text-muted-foreground">
                    <a href="tel:+12125551234" className="hover:text-accent transition-colors">
                      +1 (212) 555-1234
                    </a>
                    <br />
                    <a href="mailto:reservations@luxerestaurant.com" className="hover:text-accent transition-colors">
                      reservations@luxerestaurant.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="rounded-lg overflow-hidden shadow-xl h-96 hover:shadow-2xl transition-shadow duration-300 animate-slide-in-right">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.232425925647!2d-74.00754!3d40.71455!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22e15e7763%3A0x82aa5f0c5e86f5ef!2s123%20Culinary%20Lane%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}
