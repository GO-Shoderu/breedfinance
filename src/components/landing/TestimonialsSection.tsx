import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Thabo Mabitsela",
    location: "Tzaneen",
    rating: 5,
    text: "Breed Finance helped me when I needed it most. The application was simple and I had the money in my account within 2 days!",
  },
  {
    name: "Rivoningo Mbalati",
    location: "Phalaborwa",
    rating: 5,
    text: "Professional service from start to finish. The team was helpful and the rates were competitive. Highly recommend!",
  },
  {
    name: "Mapula Mogoboya",
    location: "Polokwane",
    rating: 5,
    text: "I've used Breed Finance twice now. Fast, reliable, and transparent. No hidden fees or surprises.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-muted-foreground">
            Don't just take our word for it
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="border-border/50">
              <CardContent className="p-6">
                <Quote className="h-8 w-8 text-primary/20 mb-4" />
                <p className="text-muted-foreground mb-4">{testimonial.text}</p>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
