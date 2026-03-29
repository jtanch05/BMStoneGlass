You are an expert Frontend Developer. Your task is to convert the provided 6 UI design mockups into a production-ready, highly professional B2B corporate website for "BM Stone & Glass". 

TECH STACK:
- Next.js (App Router)
- React
- Tailwind CSS (Strictly use utility classes)
- Lucide React (for minimalist icons)

DESIGN SYSTEM & VISUAL RULES:
1. Strict Layout Match: Faithfully replicate the grid layouts, padding, and minimalist typography shown in the images.
2. Color Palette: 
   - Backgrounds: Pure White (`bg-white` or `#FFFFFF`).
   - Primary Accent: Deep Corporate Navy (e.g., `bg-[#0f172a]` or `text-slate-900`).
   - Secondary Text: Slate Gray (`text-slate-600` for descriptions).
3. Prohibition: ABSOLUTELY NO glassmorphism, no background blur (`backdrop-blur`), no colorful gradients, and no soft/large drop shadows. Keep borders crisp (`rounded-none` or `rounded-sm`).

COMPONENT & CODE STRUCTURE:
1. Componentization: Break down the UI into reusable React components (e.g., `<Navbar />`, `<Footer />`, `<ProductCard />`, `<ProjectGrid />`). Do not write everything in one massive file.
2. Responsive Design: The provided designs are desktop views. You MUST make the entire website fully responsive for Mobile and Tablet using Tailwind's `md:` and `lg:` prefixes.
3. Mock Data: For the product catalog and engineering gallery, create a constant array of objects (e.g., `const products = [...]`) at the top of the file or in a separate data file so I can easily connect a CMS later. Use high-quality placeholder images (like unsplash source URLs) for products and factories.

ADDITIONAL INTERACTIVE REQUIREMENTS (Not shown in images):
1. Buttons: All primary navy blue buttons must have `hover:bg-slate-800 transition-colors duration-200`.
2. Mobile Menu: Create a functional responsive hamburger menu for mobile. When clicked, it should open a full-screen, solid white background (`bg-white`) overlay with large navy blue text links. NO blur, NO glassmorphism.
3. Forms: After submitting the contact form, show a minimalist rectangular success modal with a solid light-gray border, a checkmark icon, and a 'Close' button.
4. Active States: Add subtle hover states to navigation links (e.g., `hover:text-blue-600`).
