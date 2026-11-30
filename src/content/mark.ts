// What each piece of the logo stands for. The geometry shown with it is measured from
// the artwork; these readings are a PROPOSAL awaiting the academy's approval.
// Each quote is taken from the academy's own website copy.

export type ChapterId = "whole" | "base" | "trunk" | "heart" | "cap" | "leaves" | "name";

export const chapters: { id: ChapterId; tab: string; title: string; text: string; quote: string }[] = [
  {
    id: "whole",
    tab: "The tree",
    title: "A tree that is also a person",
    text: "Look once and it is a tree: roots, trunk and crown. Look again and someone is standing there with both arms raised. We read it as one idea: students grow when somebody holds the space for them to reach.",
    quote: "Make learning a truly fun experience.",
  },
  {
    id: "base",
    tab: "Roots",
    title: "Fundamentals come first",
    text: "The trunk does not simply stop. It spreads into a wide, pointed base, like roots gripping the ground or an open book seen edge-on. Everything above stands on it.",
    quote: "Well begun is half done. Get your fundamentals clear early.",
  },
  {
    id: "trunk",
    tab: "Trunk",
    title: "A person reaching",
    text: "One blue form rises and divides into two raised arms. It is the student, upright and stretching, and equally the mentor who lifts them.",
    quote: "Work towards your dream by setting small goals in the right direction.",
  },
  {
    id: "heart",
    tab: "Heart",
    title: "Care sits at the centre",
    text: "A heart rests between the two arms, almost exactly on the vertical axis. Care is not decoration here: it is what the whole figure is holding.",
    quote: "A comfortable, friendly, motivating environment with personalized focus.",
  },
  {
    id: "cap",
    tab: "Cap",
    title: "Achievement grows out of care",
    text: "A graduation cap sits just above the heart, tipped a little to the right. Success rests on care; it does not replace it.",
    quote: "Make quality education accessible and impactful.",
  },
  {
    id: "leaves",
    tab: "Leaves",
    title: "Eighteen leaves, eighteen directions",
    text: "Eight ember red, four flame orange and six sun gold, each with its own size and angle. Read each leaf as a student: part of one tree, growing their own way.",
    quote: "One-to-one attention with customized teaching based on student needs.",
  },
  {
    id: "name",
    tab: "Name",
    title: "Calm and fire",
    text: "IITian’s is set in the blue of the trunk and Chinmay in the warmth of the leaves, with Academy on a blue banner beneath. Blue for depth and steadiness, flame for curiosity.",
    quote: "Excellence in Education.",
  },
];
