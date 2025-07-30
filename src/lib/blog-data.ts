
export const posts = [
  {
    title: "Understanding React Hooks",
    slug: "understanding-react-hooks",
    date: "July 15, 2024",
    description: "A deep dive into how React Hooks work and how they can simplify your components.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "react logo",
    content: `
React Hooks have revolutionized the way we write components. Before hooks, we had to rely on class components to manage state or lifecycle methods. Now, with hooks like \`useState\`, \`useEffect\`, and \`useContext\`, we can use state and other React features in functional components.

### useState
The \`useState\` hook is the most common one. It lets you add state to functional components.

\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

This is just the tip of the iceberg. Hooks allow for cleaner, more reusable code.
    `,
  },
  {
    title: "A Guide to Tailwind CSS",
    slug: "guide-to-tailwind-css",
    date: "July 10, 2024",
    description: "Learn the basics of Tailwind CSS and why it's a great choice for modern web development.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "css code",
    content: `
Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs without ever leaving your HTML. It's a different approach compared to frameworks like Bootstrap or Foundation.

### Core Concepts
Instead of pre-styled components, Tailwind provides utility classes. For example, to create a card, you wouldn't use a \`.card\` class. Instead, you would compose it using utilities:

\`\`\`html
<div class="bg-white rounded-lg shadow-md p-6">
  <h2 class="text-xl font-bold mb-2">Card Title</h2>
  <p class="text-gray-700">This is a card built with utility classes.</p>
</div>
\`\`\`

This approach gives you complete control over the styling of your components.
    `,
  },
  {
    title: "Getting Started with Next.js",
    slug: "getting-started-with-nextjs",
    date: "July 5, 2024",
    description: "A beginner-friendly tutorial on setting up your first Next.js application.",
    image: "https://placehold.co/600x400.png",
    "data-ai-hint": "nextjs logo",
    content: `
Next.js is a powerful React framework for building server-rendered applications, static websites, and more. It comes with a lot of features out of the box, like file-based routing, server-side rendering, and API routes.

### Installation
To start a new Next.js project, you can use \`create-next-app\`:

\`\`\`bash
npx create-next-app@latest my-next-app
cd my-next-app
npm run dev
\`\`\`

This will set up a new project and start a development server. You can then start building your pages in the \`pages\` directory.
`
  },
];
