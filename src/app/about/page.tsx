import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/main-layout';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowRight, Users, Target, Award, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about our mission to empower developers with modern web development tools and best practices.',
  openGraph: {
    title: 'About Us - WebApp Template',
    description:
      'Learn about our mission to empower developers with modern web development tools and best practices.',
  },
};

const stats = [
  { label: 'Active Users', value: '10,000+', icon: Users },
  { label: 'Countries', value: '50+', icon: Globe },
  { label: 'Success Rate', value: '99.9%', icon: Target },
  { label: 'Awards', value: '15+', icon: Award },
];

const team = [
  {
    name: 'Sarah Johnson',
    role: 'Founder & CEO',
    bio: 'Former senior developer at major tech companies with 10+ years of experience.',
    avatar: '/avatars/sarah.jpg',
  },
  {
    name: 'Mike Chen',
    role: 'Lead Developer',
    bio: 'Full-stack developer passionate about creating scalable and maintainable code.',
    avatar: '/avatars/mike.jpg',
  },
  {
    name: 'Emily Davis',
    role: 'UI/UX Designer',
    bio: 'Creative designer focused on creating beautiful and intuitive user experiences.',
    avatar: '/avatars/emily.jpg',
  },
];

export default function AboutPage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="from-background via-background to-muted/20 relative overflow-hidden bg-gradient-to-br py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-center">
            <Badge variant="secondary" className="mb-4">
              About WebApp
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Empowering Developers
              <span className="from-primary to-primary/60 block bg-gradient-to-r bg-clip-text text-transparent">
                Worldwide
              </span>
            </h1>
            <p className="text-muted-foreground mx-auto max-w-3xl text-xl">
              We&apos;re on a mission to make modern web development accessible
              to everyone. Our templates and tools help developers build better
              applications faster.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="bg-primary/10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg">
                  <stat.icon className="text-primary h-6 w-6" />
                </div>
                <div className="text-primary text-3xl font-bold">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold sm:text-4xl">Our Mission</h2>
              <p className="text-muted-foreground text-lg">
                We believe that every developer deserves access to high-quality,
                production-ready templates and tools. Our mission is to
                accelerate the development process while maintaining the highest
                standards of code quality and user experience.
              </p>
              <p className="text-muted-foreground text-lg">
                By providing comprehensive templates with modern best practices,
                we help teams focus on building unique features rather than
                reinventing the wheel.
              </p>
              <Button asChild>
                <a href="/contact">
                  Get in Touch
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
            <div className="relative">
              <div className="from-primary/20 to-primary/5 aspect-square rounded-2xl bg-gradient-to-br" />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-muted/30 py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 space-y-4 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Meet Our Team</h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              The passionate people behind WebApp template and our mission to
              empower developers worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member) => (
              <Card key={member.name} className="text-center">
                <CardHeader>
                  <Avatar className="mx-auto mb-4 h-20 w-20">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>
                      {member.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle>{member.name}</CardTitle>
                  <Badge variant="secondary">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {member.bio}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 space-y-4 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">Our Values</h2>
            <p className="text-muted-foreground mx-auto max-w-2xl text-xl">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Quality First</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We never compromise on code quality. Every template is built
                  with best practices, proper TypeScript, and comprehensive
                  testing.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Developer Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We prioritize developer experience above all else. Clean code,
                  clear documentation, and intuitive APIs are our focus.
                </CardDescription>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Open Source</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We believe in the power of open source. All our templates are
                  freely available and we welcome contributions from the
                  community.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
