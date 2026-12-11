# Case-study generator

Builds the four case studies in `site/work/<slug>/` (DropDial, Dapper Den, Traackly,
Svaagat Travels) with the same two-mode layout as the original portfolio:
a "Pick one" screen, the Interactive scroll board with its cold-open intro,
and the long-form Read article.

- `p_<project>.py`: all the content of one study (article, board text, images,
  tour steps, captions, intro numbers). Edit these.
- `casegen.py`: re-skins `tpl/ikarus-nest.html` (the original layout) with a project's content
  and writes `site/work/<slug>/index.html` plus `site/_astro/cold-<slug>.js`.
- `homecards.py`: rewrites the homepage work cards from the project files. It expects the
  original card markup; the cards are already converted in `site/index.html`.
- Images live in `site/assets/projects/<slug>/` (WebP screenshots, an `intro.mp4` reel and its poster).

Rebuild after editing (all four, so the "Next case study" cards stay in sync):

```bash
cd scripts/case-studies
python3 casegen.py p_dropdial p_dapperden p_traackly p_svaagat
```
