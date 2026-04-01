"use client";

import { CardStack, CardStackItem } from "@/components/ui/card-stack";

const items: CardStackItem[] = [
  {
    id: 1,
    title: "Android Certification",
    description: "Professional certification for Android development and app engineering.",
    imageSrc: "/android certificate.png",
  },
  {
    id: 2,
    title: "CC Certification",
    description: "Cloud Computing certification demonstrating foundational cloud knowledge.",
    imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Certificate AI",
    description: "Specialized training and certification in Artificial Intelligence technologies.",
    imageSrc: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Certificate HP",
    description: "Technical certification program completed under HP.",
    imageSrc: "https://images.unsplash.com/photo-1537498425277-c283d32ef9db?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Cybersecurity",
    description: "Comprehensive training in network security and threat mitigation.",
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Infsyns",
    description: "Technical achievement in comprehensive systems software.",
    imageSrc: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Internship Certificate",
    description: "Successfully completed professional internship program.",
    imageSrc: "/intern1.jpeg",
  },
  {
    id: 8,
    title: "Intern Letter",
    description: "Official Letter of Recommendation and completion for internship.",
    imageSrc: "/intern1.jpeg",
  },
  {
    id: 9,
    title: "Intern 1",
    description: "Initial internship completion verification and certification.",
    imageSrc: "/intern1.jpeg",
  },
  {
    id: 10,
    title: "Record Punches Karate",
    description: "Special achievement and record logged in Karate.",
    imageSrc: "/record punches karate.jpeg",
  },
  {
    id: 11,
    title: "Tech Vedhu PY",
    description: "Technical training certification for Python Programming.",
    imageSrc: "/tech vedhu py.jpeg",
  },
  {
    id: 12,
    title: "Visruthsarwin - Certificate Maths",
    description: "Advanced mathematical achievement and certification.",
    imageSrc: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 13,
    title: "Visruthsarwin - DAA Coursera",
    description: "Design and Analysis of Algorithms certification from Coursera.",
    imageSrc: "https://images.unsplash.com/photo-1516245834210-c4c142787335?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 14,
    title: "Visruth Webinar UI & UX",
    description: "Participation and proficiency in advanced UI and UX design webinar.",
    imageSrc: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="w-full py-20 pb-32">
      <h1 className="heading text-center mb-10">
        My Professional <span className="text-purple">Certificates</span>
      </h1>
      <div className="mx-auto w-full max-w-5xl p-4 flex justify-center">
        <CardStack
          items={items}
          initialIndex={0}
          autoAdvance
          intervalMs={2500}
          pauseOnHover
          showDots
        />
      </div>
    </section>
  );
}
