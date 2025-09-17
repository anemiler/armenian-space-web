import React from "react";
import { Card, CardContent } from "../ui/card";
import  imagenote  from "../img/imagenote.png";
import imagemision from "../img/misin.png";
import  '../styles/about.css';
import { Heart, Users, Briefcase, MapPin, Target, Award } from "lucide-react";

export function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: "Community First",
      description:
        "We believe in strengthening the Armenian community by connecting people with meaningful opportunities.",
    },
    {
      icon: Users,
      title: "Cultural Understanding",
      description:
        "We understand the unique needs and values of Armenian professionals and businesses.",
    },
    {
      icon: Briefcase,
      title: "Quality Opportunities",
      description:
        "We curate job listings to ensure quality matches between employers and job seekers.",
    },
  ];

  const stats = [
    { id: 1, number: "5+", label: "Years Serving the Community" },
    { id: 2, number: "1,200+", label: "Successful Job Placements" },
    { id: 3, number: "500+", label: "Partner Businesses" },
    { id: 4, number: "15,000+", label: "Community Members" },
  ];

  return (
    <div className="min-h-screen pt-8 bg-gray-50">
      <section className="section">
        <div className="container">
          <div className="grid-2-cols-lg">
            <div>
              <h1 className="h1-large">About Armenian space</h1>
              <div className="prose-lg text-gray-600 max-w-none">
                <p className="text-xl leading-relaxed mb-6">
                  We are based in Los Angeles. This platform is created to help
                  Armenians find jobs or employees easily. Here you can find
                  current job listings, post opportunities, and become part of a
                  supportive community.
                </p>
                <p className="text-lg leading-relaxed">
                  Founded by members of the Armenian community, we understand the
                  importance of cultural connection and mutual support in
                  professional growth. Our mission is to bridge the gap between
                  talented Armenian professionals and businesses that value our
                  community's skills and work ethic.
                </p>
              </div>
            </div>
            <div>
              <Card className="card">
              <img src={imagenote} alt="Los Angeles Armenian community" className="image" />
                <CardContent className="card-content">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="icon-large text-violet-600" />
                    <span className="font-medium text-gray-900">
                      Based in Los Angeles
                    </span>
                  </div>
                  <p className="text-gray-600">
                    Serving the Armenian community across Greater Los Angeles, from
                    Glendale to Hollywood and beyond.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-gradient-values">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="h2">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What drives us to serve the Armenian community with dedication and
              purpose
            </p>
          </div>

          <div className="grid-3-cols-md">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="card">
                  <CardContent className="card-content text-center">
                    <div className="icon-circle">
                      <Icon className="icon-large" />
                    </div>
                    <h3 className="h3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="section">
        <div className="container">
          <div className="grid-2-cols-lg">
            <div>
           <img src={imagemision} alt="Los Angeles Armenian community" className="image" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Target className="icon-large text-violet-600" />
                <h2 className="h2">Our Mission</h2>
              </div>
              <div className="space-y-4">
                <p className="text-lg text-gray-600 leading-relaxed">
                  To create a thriving ecosystem where Armenian professionals and
                  businesses can connect, grow, and succeed together. We believe
                  that by supporting each other, we strengthen not just individual
                  careers but our entire community.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Whether you're a recent graduate looking for your first
                  opportunity, an experienced professional seeking new challenges,
                  or a business owner looking to hire talented individuals who share
                  your values, we're here to help.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="h2">Our Impact</h2>
            <p className="text-lg text-gray-600">
              Numbers that reflect our commitment to the Armenian community
            </p>
          </div>

          <div className="grid-4-cols-lg">
            {stats.map((stat) => (
              <Card key={stat.id} className="card">
                <CardContent className="card-content">
                  <p className="stats-text-number">{stat.number}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="h2">Built by the Community, for the Community</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our platform was created by Armenian professionals who understand the
              challenges and opportunities within our community. We're not just a
              job board – we're your neighbors, friends, and fellow community
              members working to create better opportunities for all.
            </p>
          </div>

          <div className="gradient-bg">
            <Award className="icon-large mx-auto mb-4" />
            <h3 className="h3">Join Our Growing Community</h3>
            <p className="text-xl opacity-90">
              Together, we're building a stronger future for Armenian professionals
              in Los Angeles and beyond.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
