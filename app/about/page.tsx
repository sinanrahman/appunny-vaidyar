import Heritage from "@/components/sections/Heritage";

export const metadata = {
  title: "About Us | Appunni Vaidyar Parvathy",
  description: "Wisdom passed down. Care made personal. Learn about our heritage.",
};

export default function AboutPage() { 
  return (
    <div className="min-h-screen bg-primary pt-16 md:pt-20 pb-10">
      <Heritage />
    </div>
  ); 
}
