import type { NavigationMenuItem } from "@nuxt/ui";
import { describe } from "zod/v4/core";

export const sidebarRoutes: NavigationMenuItem[][] = [
  [
    {
      label: "Conversations",
      icon: "lucide:message-square",
      to: "/dashboard/conversation",
    },
    { label: "Code Generation", icon: "lucide:code", to: "/dashboard/code" },
    {
      label: "AI Article Writer",
      icon: "lucide:square-pen",
      to: "/dashboard/write-article",
    },
    {
      label: "Blog Title Generator",
      icon: "lucide:hash",
      to: "/dashboard/generate-blog-title",
    },
    {
      label: "Background Removal",
      icon: "lucide:eraser",
      to: "/dashboard/remove-background",
    },
    {
      label: "Full Image Editor",
      icon: "lucide:image-sparkles",
      to: "/dashboard/full-image-editor",
    },
    {
      label: "Image Generator",
      icon: "lucide:square-sparkles",
      to: "/dashboard/image-generator",
    },
    {
      label: "Resume Reviewer",
      icon: "lucide:file-check",
      to: "/dashboard/review-resume",
    },
  ],
];

export const tools: {
  id: number;
  path: string;
  icon: string;
  title: string;
  description: string;
  btnTxt: string;
}[] = [
  {
    id: 1,
    path: "/dashboard/conversation",
    icon: "lucide:message-square",
    title: "Conversation",
    description:
      "Get clear, useful answers through natural conversation. Ask questions, explore ideas, draft or improve writing, and get help with everyday tasks. It adapts to what you need, making it easier to think things through and move from questions to next steps.",
    btnTxt: "Start Conversation",
  },
  {
    id: 2,
    path: "/dashboard/code",
    icon: "lucide:code",
    title: "Code Generation",
    description:
      "It helps you turn ideas and instructions into working code. Describe what you want to build, and it can draft functions, explain existing code, suggest improvements, and help troubleshoot errors. It supports your development workflow so you can spend more time refining your project and less time on repetitive coding tasks.",
    btnTxt: "Generate Code",
  },
  {
    id: 3,
    path: "/dashboard/write-article",
    icon: "lucide:square-pen",
    title: "AI Article Writer",
    description:
      "The AI Article Writer helps you turn ideas into clear, engaging articles. Share a topic, audience, and preferred tone, and it can help shape an outline, draft content, and refine your writing. Use it to get past the blank page and create articles that are easier to review and make your own.",
    btnTxt: "Generate Article",
  },
  {
    id: 4,
    path: "/dashboard/generate-blog-title",
    icon: "lucide:hash",
    title: "Blog Title Generator",
    description:
      "AI-based blog title generator turns your topic or draft into catchy, relevant title ideas. Enter a few details about your post, and it suggests options tailored to your audience and tone. Find a title that grabs attention and gives readers a clear idea of what your blog is about.",
    btnTxt: "Generate Blog title",
  },
  {
    id: 5,
    path: "/dashboard/remove-background",
    icon: "lucide:eraser",
    title: "Background Removal",
    description:
      "Remove the background from an image in just a few clicks. This AI-powered tool detects the main subject and separates it from the background, giving you a clean image ready for presentations, product listings, social media, or creative projects.",
    btnTxt: "Remove Background",
  },
  {
    id: 6,
    path: "/dashboard/full-image-editor",
    icon: "lucide:image-sparkles",
    title: "Full image Editor",
    description:
      "Upload an image and describe the changes you’d like to make. This AI-powered editor modifies your original image to match your preferences, whether you want to adjust colors, change the background, or add or remove details. Refine the result until it looks the way you want.",
    btnTxt: "Edit Image",
  },
  {
    id: 7,
    path: "/dashboard/image-generator",
    icon: "lucide:square-sparkles",
    title: "Image Generator",
    description:
      "Turn your ideas into images with a simple text prompt. Describe the subject, mood, and visual style you want, and the AI image generator will create an image based on your direction. Adjust your prompt to explore different looks and bring your creative vision to life.",
    btnTxt: "Generate Image",
  },
  {
    id: 8,
    path: "/dashboard/review-resume",
    icon: "lucide:file-check",
    title: "Resume Reviewer",
    description:
      "Upload your Resume as a PDF and get AI-powered feedback to help improve it. The tool reviews your experience, skills, wording, and overall presentation, then shares its assessment and practical suggestions for making your résumé clearer and more compelling.",
    btnTxt: "Review Resume",
  },
];
