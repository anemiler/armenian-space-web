import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Briefcase, Building, DollarSign, Users, CheckCircle } from "lucide-react";
import "../styles/PostJobPage.css";

export function PostJobPage() {
  const [formData, setFormData] = useState({
    companyName: "",
    jobTitle: "",
    category: "",
    jobType: "",
    location: "",
    salary: "",
    salaryType: "",
    description: "",
    requirements: "",
    benefits: "",
    contactEmail: "",
    contactPhone: "",
    applicationInstructions: "",
    featuredListing: false,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const categories = [
    "Technology", "Hospitality", "Design", "Finance", "Sales",
    "Healthcare", "Education", "Manufacturing", "Retail", "Other",
  ];

  const jobTypes = [
    "Full-time", "Part-time", "Contract", "Freelance", "Internship",
  ];

  const salaryTypes = [
    "Per Year", "Per Hour", "Per Project", "Commission", "Negotiable",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  if (isSubmitted) {
    return (
      <div className="page min-h-screen flex-center">
        <Card className="card shadow-xl bg-white-frosted max-w-md mx-6">
          <CardContent className="p-8 text-center">
            <div className="icon-circle success-gradient mb-6 flex-center">
              <CheckCircle className="icon-white" />
            </div>
            <h2 className="title-2xl font-medium text-gray-900 mb-4 font-editorial">
              Job Posted Successfully!
            </h2>
            <p className="text-gray-600 mb-6">
              Your job listing has been submitted and will be reviewed within 24 hours.
              We'll notify you once it's live on the platform.
            </p>
            <Button
              className="btn-gradient w-full"
              onClick={() => setIsSubmitted(false)}
            >
              Post Another Job
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="page min-h-screen pt-8">
      <div className="container max-w-4xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="title-4xl mb-4 text-gray-900 font-editorial">Post a Job</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Find talented professionals from the Armenian community. Fill out the form below to post your job opportunity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Company Information */}
          <Card className="card shadow-sm bg-white-frosted">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-editorial">
                <Building className="icon-violet" />
                Company Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange("companyName", e.target.value)}
                  placeholder="Enter your company name"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="contactEmail">Contact Email *</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={formData.contactEmail}
                    onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                    placeholder="hiring@company.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="contactPhone">Contact Phone</Label>
                  <Input
                    id="contactPhone"
                    type="tel"
                    value={formData.contactPhone}
                    onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card className="card shadow-sm bg-white-frosted">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-editorial">
                <Briefcase className="icon-violet" />
                Job Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="jobTitle">Job Title *</Label>
                <Input
                  id="jobTitle"
                  value={formData.jobTitle}
                  onChange={(e) => handleInputChange("jobTitle", e.target.value)}
                  placeholder="e.g. Senior Software Engineer"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleInputChange("category", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="jobType">Job Type *</Label>
                  <Select
                    value={formData.jobType}
                    onValueChange={(value) => handleInputChange("jobType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      {jobTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <Label htmlFor="location">Location *</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange("location", e.target.value)}
                  placeholder="e.g. Los Angeles, CA"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="salary">Salary Range</Label>
                  <Input
                    id="salary"
                    value={formData.salary}
                    onChange={(e) => handleInputChange("salary", e.target.value)}
                    placeholder="e.g. $50,000 - $70,000"
                  />
                </div>
                <div>
                  <Label htmlFor="salaryType">Salary Type</Label>
                  <Select
                    value={formData.salaryType}
                    onValueChange={(value) => handleInputChange("salaryType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select salary type" />
                    </SelectTrigger>
                    <SelectContent>
                      {salaryTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Job Description */}
          <Card className="card shadow-sm bg-white-frosted">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-editorial">
                <Users className="icon-violet" />
                Job Description
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="description">Job Description *</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  placeholder="Describe the role, responsibilities, and what makes this opportunity special..."
                  rows={5}
                  required
                />
              </div>
              <div>
                <Label htmlFor="requirements">Requirements & Qualifications</Label>
                <Textarea
                  id="requirements"
                  value={formData.requirements}
                  onChange={(e) => handleInputChange("requirements", e.target.value)}
                  placeholder="List required skills, experience, education, etc..."
                  rows={4}
                />
              </div>
              <div>
                <Label htmlFor="benefits">Benefits & Perks</Label>
                <Textarea
                  id="benefits"
                  value={formData.benefits}
                  onChange={(e) => handleInputChange("benefits", e.target.value)}
                  placeholder="Health insurance, vacation time, professional development, etc..."
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="applicationInstructions">Application Instructions</Label>
                <Textarea
                  id="applicationInstructions"
                  value={formData.applicationInstructions}
                  onChange={(e) => handleInputChange("applicationInstructions", e.target.value)}
                  placeholder="How should candidates apply? What should they include?"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Pricing Options */}
          <Card className="card shadow-sm bg-white-frosted">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl font-editorial">
                <DollarSign className="icon-violet" />
                Listing Options
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="listing-option standard-listing">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-gray-900">Standard Listing</h4>
                      <p className="text-sm text-gray-600">30-day listing, basic visibility</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">Free</p>
                    </div>
                  </div>
                </div>

                <div className="listing-option featured-listing">
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="featuredListing"
                      checked={formData.featuredListing}
                      onCheckedChange={(checked) => handleInputChange("featuredListing", checked)}
                    />
                    <div className="flex-1">
                      <Label htmlFor="featuredListing" className="font-medium text-gray-900">
                        Featured Listing (+$49)
                      </Label>
                      <p className="text-sm text-gray-600 mt-1">
                        Highlighted placement, appears at top of search results, increased visibility
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-violet-600">$49</p>
                      <p className="text-xs text-gray-500">30 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center">
            <Button
              type="submit"
              size="lg"
              className="postjob-btn"   
            >
              {formData.featuredListing ? "Post Job - $49" : "Post Job - Free"}
            </Button>
          </div>


        </form>
      </div>
    </div>
  );
}
