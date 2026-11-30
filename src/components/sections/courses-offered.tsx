import { PhotoFrame } from "@/components/motion/media";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { SectionHeading } from "@/components/ui/section";
import { photos, type Photo } from "@/content/photos";
import { whatsappUrl } from "@/content/site";

const formats: { title: string; note: string; photo: Photo; text: string }[] = [
  {
    title: "Personal Coaching",
    note: "just you and your mentor",
    photo: photos.personal,
    text: "Go full personal with one-on-one coaching, monitoring and mentoring your way to success. Get all your doubts clear with maximum efficiency. Learn at your own pace. Save time. Learn smart work.",
  },
  {
    title: "Online Tutorials",
    note: "from wherever you are",
    photo: photos.online,
    text: "Don't let the barrier of distance hinder you from realizing your potential. Get started now online with personalized attention and expert guidance.",
  },
  {
    title: "Group Coaching",
    note: "better together",
    photo: photos.classroom,
    text: "IITian's Chinmay Academy is the place where learning is truly fun. Fall in love with the subject, be it Physics, Maths, Chemistry or Biology. Learn the practical aspects and you shall cherish the experience of learning.",
  },
  {
    title: "Foundation Courses (up to Class 10)",
    note: "start early",
    photo: photos.foundation,
    text: "Well begun is half done. Get your fundamentals clear early and move on to concept application. Get ahead of your schoolmates. Learn problem-solving skills, objective approach, test-taking strategies and fast calculation.",
  },
];

export function CoursesOffered() {
  return (
    <section className="section bg-paper" id="our-courses">
      <div className="container-x">
        <SectionHeading eyebrow="Our Courses" title="Four ways to learn with us" intro="From Class 6 foundations to JEE Advanced, in the classroom, one-on-one or online." />
        <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2">
          {formats.map((f, i) => (
            <Reveal as="li" key={f.title} delay={(i % 2) * 0.1}>
              <PhotoFrame photo={f.photo} className="aspect-[4/3]" sizes="(min-width:1344px) 616px, (min-width:768px) 50vw, 100vw" drift={3} />
              <p className="hand mt-5 text-3xl text-flame-600">{f.note}</p>
              <h3 className="mt-1 text-3xl font-semibold sm:text-4xl">{f.title}</h3>
              <p className="mt-3 max-w-xl text-[17px] leading-8 text-muted">{f.text}</p>
            </Reveal>
          ))}
        </ul>
        <div className="mt-16 text-center">
          <a href={whatsappUrl("Hello, I would like to enquire about your courses.")} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <WhatsAppIcon />
            Enquire Now
          </a>
        </div>
      </div>
    </section>
  );
}
