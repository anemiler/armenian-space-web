import React from "react";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import ImageSrc from "../img/nkar1.png";
import "../styles/home.css";
import { Search, Briefcase, Users, TrendingUp, MapPin, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function HomePage({ onPageChange }) {
  const navigate = useNavigate();


  const go = (pageKeyOrPath) => {
    const map = {
      jobs: "/jobs",
      post: "/post",
    };
    const path = map[pageKeyOrPath] || pageKeyOrPath;
    navigate(path);
    if (typeof onPageChange === "function") onPageChange(pageKeyOrPath);
  };

  const stats = [
    { label: "Active Jobs", value: "1,247", icon: Briefcase, color: "violet" },
    { label: "Job Seekers", value: "3,892", icon: Users, color: "blue" },
    { label: "Employers", value: "456", icon: TrendingUp, color: "emerald" },
    { label: "Successful Hires", value: "2,341", icon: Users, color: "amber" },
  ];

  const featuredJobs = [
    {
      title: "Software Engineer",
      company: "Tech Armenia LLC",
      location: "Los Angeles, CA",
      type: "Full-time",
      salary: "$85,000 - $120,000",
    },
    {
      title: "Restaurant Manager",
      company: "Ararat Restaurant",
      location: "Glendale, CA",
      type: "Full-time",
      salary: "$50,000 - $65,000",
    },
    {
      title: "Graphic Designer",
      company: "Creative Studio",
      location: "Burbank, CA",
      type: "Part-time",
      salary: "$25 - $35/hour",
    },
  ];

  return (
    <div className="min-height-screen">
      <section className="hero-section">
        <div className="containeer grid-two-columns">
          <div className="hero-text">
            <h1 className="hero-title">
              We connect the Armenian community to find work and workers together.
            </h1>
            <p className="hero-subtitle">
              Join thousands of Armenians in Los Angeles who have found their perfect job match through our community-focused platform.
            </p>

            <div className="btn-group">
              <Button
                size="lg"
                className="btn-gradient"
                onClick={() => go("jobs")}
              >
                <Search className="icon" />
                Find a Job
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="btn-outline"
                onClick={() => go("post")}
              >
                <Briefcase className="icon" />
                Post a Job
              </Button>
             
            </div>
          </div>

          <div className="hero-image-card">
            <Card className="card-transparent">
              <CardContent>
                <img
                  src={ImageSrc}
                  alt="Armenian community working together"
                  className="image-rounded"
                />
                <div className="success-story">
                  <p className="small-text">Success Story</p>
                  <h3 className="story-title">"Found my dream job in 2 weeks!"</h3>
                  <p className="story-text">
                    "ArmenianJobs helped me connect with an amazing company in Glendale. The Armenian community support made all the difference."
                  </p>
                  <p className="story-author">- Armen K., Software Developer</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="containeer text-center">
          <h2 className="section-title">Building Careers, Strengthening Community</h2>
          <p className="section-subtitle">
            See how we're making a difference in the Armenian community across Los Angeles
          </p>

          <div className="grid-four-columns">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Card key={i} className="card-transparent card-hover">
                  <CardContent className="text-center p-6">
                    <div className={`icon-circle icon-gradient-${stat.color}`}>
                      <Icon className="icon-white" />
                    </div>
                    <p className="stat-number">{stat.value}</p>
                    <p className="stat-label">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="featured-jobs-section">
        <div className="containeer text-center">
          <h2 className="section-title">Featured Opportunities</h2>
          <p className="section-subtitle">
            Discover the latest job openings from Armenian businesses and community partners
          </p>

          <div className="grid-three-columns">
            {featuredJobs.map((job, i) => (
              <Card key={i} className="card-transparent card-hover">
                <CardContent className="p-6">
                  <div className="job-header">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                  </div>

                  <div className="job-details">
                    <div className="job-detail-item">
                      <MapPin className="icon-small" />
                      <span>{job.location}</span>
                    </div>
                    <div className="job-detail-item">
                      <Clock className="icon-small" />
                      <span>{job.type}</span>
                    </div>
                    <div className="job-detail-item">
                      <TrendingUp className="icon-small" />
                      <span>{job.salary}</span>
                    </div>
                  </div>

                  <Button
                    className="viewbtn"
                    onClick={() => go("jobs")}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              variant="outline"
              size="lg"
              className="btn-out"
              onClick={() => go("jobs")}
            >
              View All Jobs
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="containeer text-center">
          <h2 className="section-title">Ready to Start Your Journey?</h2>
          <p className="section-subtitle mb-8">
            Join our community today and discover opportunities that match your skills and aspirations.
          </p>
          <div className="btn-group justify-center">
            <Button
              size="lg"
              className="btn-gradient"
              onClick={() => go("jobs")}
            >
              Browse Jobs
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="btn-outline"
              onClick={() => go("post")}
            >
              Hire Talent
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
