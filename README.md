<div align="center">

# Portfolio

**Full Stack Developer specialising in applied AI.**<br>
I build software with LLMs, RAG, AI agents and real-time voice, from the database to the interface.

[Live site](https://noaregui.github.io/Web-portfolio/) · [LinkedIn](https://www.linkedin.com/in/ainhoa-leon-arrieta/) · [Contact](https://noaregui.github.io/Web-portfolio/#contact)

<div align="center">
	<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbm5hbTZpODU1NGt4eWI4Mmlqc3Zma2F1ZzN3bm9ydmlxeHZ5YW02cyZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gicYGfRxoJlFqYpwnE/giphy.gif"></img>
</div>

<br>

<img src="docs/tour.gif" alt="Scrolling through the portfolio: hero, what I build, tech stack, projects and contact" width="720">

</div>

---

Hi! This repo serves two purposes:

- **If you're a recruiter or hiring manager**, it's a quick overview of what I build and where to see the full work.
- **If you're building your own portfolio** (and putting it off, as we all do), you're welcome to fork this setup and adapt it to yours.

## For recruiters

I'm a Full Stack Developer focused on applied AI. I've worked on AI platforms for healthcare and public procurement, voice agents, WhatsApp assistants and full-stack web apps.

| Area | Tech & approach |
| --- | --- |
| **AI** | RAG over knowledge bases, tool-use agents, structured outputs, LLM-as-a-judge evaluation, real-time voice |
| **Backend** | Python, FastAPI, asyncio, Node.js, PostgreSQL + pgvector, MongoDB, REST APIs, WebSockets |
| **Frontend** | React, TypeScript, Vue, Nuxt |
| **Cloud & workflow** | AWS (Bedrock, S3, SQS, ECS Fargate, Cognito), Docker, CI, spec-driven development |

Where to look:

- **Projects**: available on the [portfolio](https://noaregui.github.io/Web-portfolio/#projects), with short case studies covering what each project is, how it works and what was built. Client work is described without code or screenshots for confidentiality.
- **CV**: downloadable from the [home page](https://noaregui.github.io/Web-portfolio/) in English and Spanish.
- **Contact**: use the [contact form](https://noaregui.github.io/Web-portfolio/#contact) whether it's for a role, a project or anything else. I'll reply as soon as I see it.

This repo itself is also a small sample of how I work: componentised Vue 3, translated copy, tests and CI on every pull request.

<div align="center">
  <img src="docs/projects.gif" alt="Project cards animating on hover" width="720">
</div>

<div align="center">
	<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWxqdGl2djlkb20zdW15Y2I5OWNnNzlnNGF4MW9kaWVlaTEzenI3NiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/WoWm8YzFQJg5i/giphy.gif"></img>
</div>

## Making your own portfolio

Building a personal site is one of those things that always gets pushed to "next weekend". If this layout fits what you're looking for, **fork it and make it yours**, no need to ask. If you publish it and feel like sharing, I'd be glad to see it.

### What's included

- A single-page home with hero, services/focus, stack, projects and contact.
- A detail view per project with a step-by-step "How it works" diagram.
- Illustrated SVG project cards with hover animations.
- English and Spanish ready out of the box (add more in `src/locales/`).
- A working contact form via [EmailJS](https://www.emailjs.com/), no custom backend required.
- Responsive layout, keyboard navigation and `prefers-reduced-motion` support.
- Vitest test suite and GitHub Actions workflow set up.
- One-command deploy to GitHub Pages.

<div align="center">
  <img src="docs/project-page.png" alt="Project detail page with header and the start of the How it works diagram" width="720">
</div>

### Getting started

You'll need Node.js `^20.19.0 || >=22.12.0`.

```bash
git clone [https://github.com/](https://github.com/)<your-user>/<your-fork>.git
cd <your-fork>
npm install
npm run dev
```

<div align="center">
	<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExa2twcmRoaWRlc2MxNWhveXBqdnpsaHY0NWF1cTVtc2JkNzVlNm03bSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/scZPhLqaVOM1qG4lT9/giphy.gif"></img>
</div>
