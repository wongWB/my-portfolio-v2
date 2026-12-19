# Updating the portfolio content

All the text on the site lives in one file:

**[`src/content/portfolio.json`](src/content/portfolio.json)**

You never need to touch the `.tsx` files to add, change or remove content. Edit that file, save, and the site updates.

## The fastest way: edit on GitHub

1. Open [`src/content/portfolio.json`](src/content/portfolio.json) on GitHub.
2. Click the pencil icon (**Edit this file**).
3. Make your change (see the examples below).
4. Click **Commit changes…**, write a short message like "Add new job", and commit to `main`.
5. The site redeploys:
   - **Vercel:** if the repo is connected to Vercel, it rebuilds automatically within a minute or two of the commit.
   - **GitHub Pages:** run `npm run deploy` on your computer after pulling the change.

## How the file is organised

```json
{
  "profile":  { ...your name, contact details and introduction... },
  "sections": [ ...one entry per section on the page, in display order... ]
}
```

Each **section** has a heading and a list of cards:

```json
{
  "title": "Jobs",
  "cards": [ ...cards... ]
}
```

Each **card** has a title and a list of `details`. Each item in `details` is shown as its own paragraph:

```json
{
  "title": "IT Executive",
  "details": [
    "Nanyang Technological University, Sep 2024-Jan 2026",
    "What you did in this role."
  ]
}
```

## Common tasks

### Add a new job

Find the section with `"title": "Jobs"` and add a card to its `cards` list. Cards show in the order they appear, so put the newest one first:

```json
{
  "title": "Jobs",
  "cards": [
    {
      "title": "Software Engineer",
      "details": [
        "Company Name, Feb 2026 - Present",
        "What you built or were responsible for."
      ]
    },
    {
      "title": "IT Executive",
      ...
    }
  ]
}
```

Note the comma `,` after the closing `}` of your new card: every card except the last one in a list needs one.

### Add a project

Find the `"Projects"` section. Replace the placeholder card (or add more cards next to it):

```json
{
  "title": "Projects",
  "cards": [
    {
      "title": "Portfolio Website",
      "details": [
        "React, TypeScript, Vite",
        "My personal portfolio, built with React and deployed on Vercel.",
        "Code: https://github.com/wongWB/my-portfolio-v2"
      ]
    }
  ]
}
```

### Add a whole new section

Add a new object to the `sections` list, wherever you want it to appear on the page. For example, to add "Certifications" after "Education":

```json
"sections": [
  {
    "title": "Education",
    "cards": [ ... ]
  },
  {
    "title": "Certifications",
    "cards": [
      {
        "title": "CompTIA A+",
        "details": ["CompTIA, 2024"]
      }
    ]
  },
  ...
]
```

### Reorder sections or cards

Move the whole `{ ... }` block up or down in its list. The page follows the order in the file.

### Remove something

Delete the whole `{ ... }` block for that card or section, and remove the comma that belonged to it.

### Change your contact details or introduction

Edit the values under `"profile"`. Keep the names on the left (`"email"`, `"phone"`, …) exactly as they are, and only change the text on the right.

## JSON rules that trip people up

- Text goes inside **double quotes** `"like this"`. Single quotes don't work.
- Items in a list or object are separated by **commas**, but there's **no comma after the last item**.
- To use a double quote inside your text, write it as `\"`. Apostrophes (`'`) are fine as they are.
- Keep the field names exactly as shown (`title`, `details`, `cards`, …). If one is missing or misspelled, the build fails instead of publishing a broken page, and your live site stays as it was until you fix it. New field names you invent (for example `"date"`) are simply ignored, so put extra info like dates in a `details` line.

If you're unsure the file is valid, paste it into [jsonlint.com](https://jsonlint.com) before committing. If a deploy fails, the Vercel build log (or `npm run build` locally) names the field that's wrong.

## Previewing locally (optional)

```bash
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173). The page refreshes as soon as you save `portfolio.json`.
