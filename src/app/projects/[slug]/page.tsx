import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { 
  SplashPage, 
  StorySection, 
  ArchitectureSection, 
  TechStackSection, 
  LessonsSection, 
  NavigationSection 
} from "@/features/projects/components/ReaderSections";
import { GitHubCard } from "@/features/projects/components/GitHubCard";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  if (!project) return { title: "Issue Not Found | VICKYVERSE" };
  
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vickyverse.com";
  const url = `${siteUrl}/projects/${project.slug}`;

  return {
    title: `${project.title} | Issue #${project.issueNumber} | VICKYVERSE`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      images: [
        {
          url: `${siteUrl}${project.coverImage}`,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [`${siteUrl}${project.coverImage}`],
    },
  };
}

export default async function IssueReaderPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const sortedProjects = [...projects].sort((a, b) => parseInt(a.issueNumber, 10) - parseInt(b.issueNumber, 10));
  const currentIndex = sortedProjects.findIndex((p) => p.slug === resolvedParams.slug);
  const project = sortedProjects[currentIndex];

  if (!project) {
    notFound();
  }

  const prevSlug = currentIndex > 0 ? sortedProjects[currentIndex - 1].slug : undefined;
  const nextSlug = currentIndex < sortedProjects.length - 1 ? sortedProjects[currentIndex + 1].slug : undefined;

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://vickyverse.com";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: project.categories ? project.categories.join(", ") : "SoftwareApplication",
    operatingSystem: "Any",
    author: {
      "@type": "Person",
      name: "Vicky"
    },
    url: `${siteUrl}/projects/${project.slug}`,
    image: `${siteUrl}${project.coverImage}`,
    dateCreated: project.createdAt,
  };

  return (
    <main className="min-h-screen bg-comic-white relative pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="fixed inset-0 bg-[url('/assets/textures/halftone-texture.svg')] opacity-10 mix-blend-overlay pointer-events-none" />
      
      <div className="container mx-auto px-4 pt-24 max-w-6xl relative z-10 flex flex-col gap-6">
        <SplashPage project={project} />
        <StorySection story={project.story} />
        <ArchitectureSection architecture={project.architecture} />
        <TechStackSection technologies={project.technologies} demoUrl={project.demoUrl} />

        {project.githubUrl && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
            <GitHubCard metrics={project.githubMetrics} className="md:col-span-2" />
          </div>
        )}

        <LessonsSection challenges={project.challenges} solutions={project.solutions} future={project.story.future} />
        <NavigationSection prevSlug={prevSlug} nextSlug={nextSlug} />
      </div>
    </main>
  );
}
