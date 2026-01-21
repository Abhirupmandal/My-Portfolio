import { motion } from "framer-motion";
import { Send, GraduationCap, Users, MessageCircle, Clock, Shield, Heart } from "lucide-react";
import coachProfile from "@/assets/coach-profile-clean.png";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const QuerySection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    studentAge: "",
    skillLevel: "",
    areaOfInterest: "",
    enquiryType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast({
        title: "Please fill required fields",
        description: "Name, Email, and Contact Number are required.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Enquiry Submitted!",
      description: "Thank you for your interest. I'll get back to you within 24-48 hours.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      studentAge: "",
      skillLevel: "",
      areaOfInterest: "",
      enquiryType: "",
      message: "",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section className="min-h-screen w-full flex flex-col justify-start px-4 sm:px-6 md:px-12 lg:px-24 py-16 sm:py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />

      {/* Section number */}
      <motion.span
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 0.05, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="absolute right-4 sm:right-6 md:right-12 top-16 sm:top-20 font-mono text-[8rem] sm:text-[12rem] md:text-[16rem] font-bold text-foreground leading-none select-none"
      >
        05
      </motion.span>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <div className="w-8 sm:w-12 h-px bg-primary" />
            <span className="text-primary font-mono text-xs sm:text-sm tracking-widest uppercase">
              Mentorship
            </span>
          </motion.div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-mono font-bold mb-4 sm:mb-6">
            Mentorship & <span className="text-gradient">Query</span>
          </h2>

          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-4 sm:mb-6"
          >
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 rounded-full blur-xl" />
              <img
                src={coachProfile}
                alt="Coach Dinesh"
                className="relative w-full h-full object-cover rounded-full border-4 border-foreground shadow-xl"
              />
            </div>
          </motion.div>

          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed px-2">
            With over 20 years of industry experience at top MNCs, I'm passionate about 
            mentoring the next generation of software professionals. Whether you're a 
            student taking your first steps into tech, or a parent seeking quality 
            guidance for your child — I'm here to help.
          </p>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10"
        >
          {[
            { icon: GraduationCap, label: "Industry Expert", desc: "20+ Years" },
            { icon: Users, label: "Students Mentored", desc: "500+" },
            { icon: Shield, label: "Safe Learning", desc: "Age-Appropriate" },
            { icon: Heart, label: "Personalized", desc: "1-on-1 Focus" },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
              className="p-2 sm:p-3 md:p-4 bg-surface-elevated border border-border text-center"
            >
              <item.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary mx-auto mb-1 sm:mb-2" />
              <p className="font-mono text-[10px] sm:text-xs md:text-sm font-semibold">{item.label}</p>
              <p className="text-[9px] sm:text-[10px] md:text-xs text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Enquiry Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-surface-elevated border border-border p-3 sm:p-4 md:p-6 lg:p-8"
        >
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <h3 className="text-base sm:text-lg md:text-xl font-mono font-bold">Submit Your Enquiry</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 md:space-y-6">
            {/* Row 1: Name & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1 sm:space-y-2">
                <Label htmlFor="name" className="font-mono text-xs sm:text-sm">
                  Parent / Student Name <span className="text-primary">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-1 sm:space-y-2">
                <Label htmlFor="email" className="font-mono text-xs sm:text-sm">
                  Email Address <span className="text-primary">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="font-mono text-sm"
                />
              </div>
            </div>

            {/* Row 2: Phone & Age */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1 sm:space-y-2">
                <Label htmlFor="phone" className="font-mono text-xs sm:text-sm">
                  Contact Number <span className="text-primary">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-1 sm:space-y-2">
                <Label htmlFor="studentAge" className="font-mono text-xs sm:text-sm">
                  Student Age / Grade
                </Label>
                <Input
                  id="studentAge"
                  placeholder="e.g., 14 years / Class 9"
                  value={formData.studentAge}
                  onChange={(e) => handleInputChange("studentAge", e.target.value)}
                  className="font-mono text-sm"
                />
              </div>
            </div>

            {/* Row 3: Skill Level & Area of Interest */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-1 sm:space-y-2">
                <Label className="font-mono text-xs sm:text-sm">Current Skill Level</Label>
                <Select
                  value={formData.skillLevel}
                  onValueChange={(value) => handleInputChange("skillLevel", value)}
                >
                  <SelectTrigger className="font-mono text-sm">
                    <SelectValue placeholder="Select skill level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1 sm:space-y-2">
                <Label className="font-mono text-xs sm:text-sm">Area of Interest</Label>
                <Select
                  value={formData.areaOfInterest}
                  onValueChange={(value) => handleInputChange("areaOfInterest", value)}
                >
                  <SelectTrigger className="font-mono text-sm">
                    <SelectValue placeholder="Select area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="programming-basics">Programming Basics</SelectItem>
                    <SelectItem value="logical-thinking">Logical Thinking</SelectItem>
                    <SelectItem value="web-app-dev">Web/App Development</SelectItem>
                    <SelectItem value="career-guidance">Career Guidance</SelectItem>
                    <SelectItem value="industry-exposure">Industry Exposure</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Row 4: Enquiry Type */}
            <div className="space-y-1 sm:space-y-2">
              <Label className="font-mono text-xs sm:text-sm">Type of Enquiry</Label>
              <Select
                value={formData.enquiryType}
                onValueChange={(value) => handleInputChange("enquiryType", value)}
              >
                <SelectTrigger className="font-mono text-sm">
                  <SelectValue placeholder="What are you looking for?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-on-1">1-on-1 Mentorship</SelectItem>
                  <SelectItem value="group-classes">Group Classes</SelectItem>
                  <SelectItem value="workshops">Workshops</SelectItem>
                  <SelectItem value="career-counselling">Career Counselling</SelectItem>
                  <SelectItem value="general-query">General Query</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Row 5: Message */}
            <div className="space-y-1 sm:space-y-2">
              <Label htmlFor="message" className="font-mono text-xs sm:text-sm">
                Message / Learning Goals
              </Label>
              <Textarea
                id="message"
                placeholder="Share your learning goals, questions, or anything you'd like me to know..."
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                className="font-mono text-sm min-h-[80px] sm:min-h-[100px] md:min-h-[120px]"
              />
            </div>

            {/* Submit Button */}
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="submit"
                className="w-full font-mono gap-2 py-4 sm:py-5 md:py-6 text-xs sm:text-sm md:text-base"
              >
                <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                Submit Enquiry
              </Button>
            </motion.div>
          </form>
        </motion.div>

        {/* Reassurance Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-6 sm:mt-8 p-3 sm:p-4 md:p-6 bg-primary/5 border border-primary/20"
        >
          <div className="flex items-start gap-2 sm:gap-3 md:gap-4">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-mono font-semibold text-xs sm:text-sm md:text-base mb-1 sm:mb-2">
                A Note to Parents
              </h3>
              <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground leading-relaxed">
                I understand the trust you place in choosing a mentor for your child. 
                All sessions are conducted with the highest ethical standards, using 
                age-appropriate content and teaching methods. My goal is to nurture 
                curiosity, build confidence, and prepare students for real-world 
                challenges in a safe, supportive environment.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Response Time & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-4 sm:mt-6 flex items-center justify-center gap-2 text-muted-foreground"
        >
          <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
          <p className="text-[10px] sm:text-xs md:text-sm font-mono">
            Expected response time: <span className="text-foreground font-medium">24-48 hours</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-4 sm:mt-6 text-center"
        >
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground italic">
            "Every expert was once a beginner. Let's start your journey together."
          </p>
          <p className="mt-1 sm:mt-2 font-mono text-primary font-semibold text-xs sm:text-sm md:text-base">
            — Coach Dinesh
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default QuerySection;
