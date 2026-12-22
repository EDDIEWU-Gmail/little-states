# Contributing to Little States

We welcome new scene ideas, copy edits, accessibility fixes, and gallery improvements. You can write issues and pull requests in English or Chinese.

## Suggest an illustration

Search the [gallery](https://eddiewu-gmail.github.io/little-states/) by English title, Chinese title, or filename first. If an existing scene fits, suggest a search term. For example, a list with no favorite documents can use `no-favorites`. An unfinished task and a completed list call for different next steps and may need separate illustrations.

Use the **Request an illustration** template. Describe what triggered the state, what the user wants to do next, and how it differs from the closest existing scene. Sketches are optional. Use fictional data and only share designs you have permission to publish.

## Submit a change

1. Branch from the latest `main`. Keep each pull request focused and link the relevant issue or include steps to reproduce the problem.
2. Preview the gallery from the repository root with `python3 -m http.server 8773 --bind 127.0.0.1 --directory dist`. Open <http://127.0.0.1:8773/>.
3. For a new scene, follow the [artwork guide](DESIGN_GUIDELINES.md). Append to [the catalog](dist/catalog.json) and supply all ten files across both themes. Preserve existing IDs and numbers so links keep working. Map any new category to English in `dist/app.js`. Update the scene counts in the homepage metadata, gallery copy, and both README languages.
4. For changes to the gallery, assets, credits, offline instructions, or catalog, rebuild and test with Node.js 22 or 24 and Python 3.9+.

   ```sh
   npm ci
   npm run build
   npm test
   ```

   Commit the updated previews and `dist/assets/little-states-complete.zip`. Keep local hosting settings, `.release/`, and `node_modules/` out of Git.

5. Test narrow and desktop screens, both languages and themes, still and animated previews, and reduced motion. Check the English default and language preference after a reload. Press `/` to search and Escape to close a preview. Test individual downloads, deep links, copy buttons, and the extracted offline viewer. Include screenshots for visual changes.
6. List sources, collaborators, credit requirements, and tools used. Only submit work you can share under the project licenses. Code and tools use MIT. Illustrations, previews, and catalog content use CC BY 4.0. Check the [attribution guide](dist/assets/ATTRIBUTION.md) and copied credits when adding artists so each contributor receives proper credit.
