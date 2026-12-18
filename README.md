# ICISD 2027 Web Application

Official website for **ICISD 2027 — International Conference on Intelligent Systems and Digital Transformation**, hosted in Hybrid Mode on **22nd & 23rd April 2027** by the Department of Computer Science & Engineering, SRM Institute of Science and Technology, Vadapalani Campus, Chennai, in association with Cardiff Metropolitan University and King Mongkut's Institute of Technology Ladkrabang (KMITL).

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion, Lucide React
- **UI Components**: shadcn/ui (Radix UI)
- **Auth**: Clerk (Optional)

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm

### Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Deployment on Vercel

1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Vite framework is detected automatically).
3. Optionally configure `VITE_CLERK_PUBLISHABLE_KEY` if authentication is enabled.
4. Click **Deploy**.
