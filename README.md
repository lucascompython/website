# Lucas de Linhares

[Portfolio](https://lucascompython.github.io/website/) · [Playground](https://lucascompython.github.io/website/playground/)

The site uses Astro and Bun. Run `bun install`, then `bun run dev` and open
`/website/`. Use `bun run build` and `bun run preview` to check the static build.

## Projects

Edit `src/projects.ts`. Each entry in `demos` appears on the homepage and
in the playground. Keep IDs unique and stable so shared links such as
`/website/playground/#terracraft` keep working.

For a new video, add `public/projects/<id>.mp4` and a preview image at
`public/projects/<id>.webp`. Copy the TerraCraft entry, update both language
descriptions, and change the ID, title, repo, technology list and URL.
For a live demo, use `kind: "live"` and an HTTPS URL that allows embedding.

## Artwork

[Four Retro Computer Sprites](https://nightspore.itch.io/four-retro-computer-sprites)
by Nightspore supplies the Macintosh GIF and its still frame for reduced motion.
The artwork is used under the creator’s terms on itch.io and is separate from the site code.
