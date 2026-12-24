# Portfolio

The portfolio of Md Aafaque Tabish: projects, case studies and resume. Live at **https://aafaque.vercel.app**.

Built with Next.js 16 (App Router, every page statically generated), TypeScript and Tailwind CSS 4, and deployed on Vercel.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build; also type-checks
```

## Where things live

| What | Where |
|---|---|
| Projects and their case studies | `src/content/projects.ts` |
| Name, links, experience, skills, resume files | `src/content/profile.ts` |
| Screenshots | `public/work/<project>/` |
| Resume PDFs | `public/resume/`, copied there by the resume's own build script |

To add a project, add an entry to `projects` with its screenshots. It appears on the home page (`featured: true` for the big rows) and gets its own page at `/work/<slug>`.

Every number on the site comes from the project's repository or its measured results.
