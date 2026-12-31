// Turns content.mjs and posts/ into page bodies. build.mjs writes them to disk.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { marked } from 'marked';
import { text, links } from './content.mjs';
import { shelf, icons } from './art.mjs';

const root = new URL('.', import.meta.url);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// Each section is a page, a nav item and a folder of Markdown files.
const folders = { writing: 'posts', life: 'life' };

function readPosts(section, lang, drafts) {
  const folder = `${folders[section]}/${lang}`;
  const dir = new URL(`${folder}/`, root);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const m = readFileSync(new URL(f, dir), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
      if (!m) throw new Error(`${folder}/${f}: missing the --- header`);
      const meta = Object.fromEntries(m[1].split(/\r?\n/).filter(Boolean).map((l) => {
        const i = l.indexOf(':');
        return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
      }));
      for (const k of ['title', 'summary', 'date']) if (!meta[k]) throw new Error(`${folder}/${f}: missing ${k}`);
      if (isNaN(Date.parse(meta.date))) throw new Error(`${folder}/${f}: date must look like 2026-12-25`);
      return { ...meta, draft: meta.draft === 'true', slug: f.slice(0, -3), html: marked.parse(m[2]) };
    })
    .filter((p) => drafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

// link(from, to) returns an href between two page paths, such as 'zh/about'.
// asset(from, file) returns the address of a file in static/.
export function makePages({ drafts = false, link, asset }) {
  const posts = Object.fromEntries(Object.keys(folders).map((s) => [s, { en: readPosts(s, 'en', drafts), zh: readPosts(s, 'zh', drafts) }]));
  const pages = [];

  for (const lang of ['en', 'zh']) {
    const t = text[lang];
    const other = lang === 'en' ? 'zh' : 'en';
    const at = (l, p = '') => [l === 'zh' ? 'zh' : '', p].filter(Boolean).join('/');

    const add = (path, title, description, main, altPath = path) => {
      const from = at(lang, path);
      const go = (p, l = lang) => link(from, at(l, p));
      const nav = ['writing', 'life', 'ask', 'about']
        .map((k) => /* English labels in both languages */ `<a href="${go(k)}"${path.split('/')[0] === k ? ' aria-current="page"' : ''}${lang === 'en' ? '' : ' lang="en"'}>${esc(text.en[k])}</a>`).join('');
      const social = [
        links.email && `<a href="mailto:${esc(links.email)}">${esc(links.email)}</a>`,
        links.linkedin && `<a href="${esc(links.linkedin)}">LinkedIn</a>`,
        links.github && `<a href="${esc(links.github)}">GitHub</a>`,
      ].filter(Boolean).join('');
      pages.push({
        path: from, lang: t.htmlLang, description,
        title: title ? `${title} | ${t.name}` : t.name,
        skip: t.skip,
        body: `<header class="wrap top${path ? '' : ' top-home'}">
${path ? `<a class="me" href="${go('')}">${esc(t.name)}</a>` : ''}
<nav>${nav}</nav>
<div class="tools"><a class="lang" lang="${text[other].htmlLang}" href="${go(altPath, other)}">${t.switchTo}</a><button class="theme" type="button" aria-label="${t.theme}" title="${t.theme}"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path fill="currentColor" d="M10 2a8 8 0 0 1 0 16z"/></svg></button></div>
</header>
<main id="main">${main(go, from)}</main>
<footer class="wrap"><p>${esc(t.disclaimer)}</p>${social ? `<p class="links">${social}</p>` : ''}</footer>`,
      });
    };

    // A row is [label, text] or [label, text, url]; with a url the label is a link.
    const rows = (r) => `<dl class="rows">${r.map(([k, v, url]) => `<div><dt>${url ? `<a href="${esc(url)}">${esc(k)}</a>` : esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
    const split = (head, body, cls = '') => `<section class="wrap split ${cls}">${head}<div>${body}</div></section>`;
    const h2 = (s) => `<h2>${esc(s)}</h2>`;
    const h1 = (s) => `<h1>${esc(s)}</h1>`;
    const lead = (s) => `<p class="lead">${esc(s)}</p>`;
    const when = (p) => p.draft ? t.draft : new Date(p.date).toLocaleDateString(lang === 'zh' ? 'zh-TW' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
    const meta = (p) => [p.tag, when(p)].filter(Boolean).map(esc).join(' · ');
    const list = (go, section, items) => items.length
      ? `<ul class="posts">${items.map((p) => `<li${p.foreign ? ` lang="${text[other].htmlLang}"` : ''}><a href="${go(`${section}/${p.slug}`, p.foreign ? other : lang)}">${esc(p.title)}</a><p>${esc(p.summary)}</p><small lang="${t.htmlLang}">${[p.foreign && t.inOther, meta(p)].filter(Boolean).join(' · ')}</small></li>`).join('')}</ul>`
      : `<p class="quiet">${esc(t.empty)}</p>`;
    // A post written in only one language is listed on both sides, marked with its language.
    const listed = (section) => [
      ...posts[section][lang],
      ...posts[section][other].filter((p) => !posts[section][lang].some((q) => q.slug === p.slug)).map((p) => ({ ...p, foreign: true })),
    ].sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
    // Home shows the newest posts of a section once it has any.
    const latest = (go, section, all) => listed(section).length
      ? split(h2(t[section]), `${list(go, section, listed(section).slice(0, 3))}<p><a class="more" href="${go(section)}">${esc(all)}</a></p>`)
      : '';
    const contact = links.email || links.linkedin
      ? `<p class="contact">${links.email ? `<a href="mailto:${esc(links.email)}">${esc(links.email)}</a>` : ''}${links.linkedin ? `<a href="${esc(links.linkedin)}">LinkedIn</a>` : ''}</p>`
      : `<p class="quiet">${esc(t.contactEmpty)}</p>`;

    // Home: name and shelf stand on one line, with the two color blocks under it.
    add('', '', t.description, (go, from) => `
<div class="wrap home">
<section class="mast">
<div class="who"><h1>${esc(t.name)}</h1>
<div class="role"><img src="${asset(from, 'lily-liu.jpg')}" alt="${esc(t.portrait)}" width="72" height="72"><p>${esc(t.role)}<br>${esc(t.school)}<br>${esc(t.where)}</p></div></div>
${shelf}
</section>
<section class="blocks">
<div class="pitch"><p>${t.hero.split(/(?<=，)/).map((s) => `<span>${esc(s)}</span>`).join('')}</p>${posts.writing[lang].length ? `<a href="${go('writing')}">${esc(t.readWriting)}</a>` : `<a href="${go('about')}">${esc(t.readAbout)}</a>`}</div>
<div class="askbox"><h2>${esc(t.ask)}</h2><p>${esc(t.askLead)}</p><a href="${go('ask')}">${esc(t.howTitle)}</a></div>
</section>
<section class="works"><h2 class="sr">${esc(t.workTitle)}</h2>${t.work.map(([k, v], i) => `<div>${icons[i]}<h3>${esc(k)}</h3><p>${esc(v)}</p></div>`).join('')}</section>
</div>
${split(h2(t.madeTitle), `${rows(t.made)}<p><a class="more" href="${go('about')}">${esc(t.allMade)}</a></p>`)}
${latest(go, 'writing', t.allWriting)}
${latest(go, 'life', t.allLife)}
${split(h2(t.offTitle), rows(t.off))}`);

    add('writing', t.writing, t.writingIntro, (go) => split(h1(t.writing), lead(t.writingIntro) + list(go, 'writing', listed('writing')), 'first'));
    add('life', t.life, t.lifeIntro, (go) => split(h1(t.life), lead(t.lifeIntro) + list(go, 'life', listed('life')), 'first'));

    add('ask', t.ask, t.askLead, () => `
${split(h1(t.ask), lead(t.askLead) + rows(t.askTypes), 'first')}
<div class="call">${split(h2(t.howTitle), `<ul class="plain">${t.how.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>${contact}`)}</div>`);

    add('about', t.about, t.description, () => `
${split(h1(t.about), `<div class="prose">${t.bio.map((s) => `<p>${esc(s)}</p>`).join('')}</div>`, 'first')}
${split(h2(t.expTitle), rows(t.exp))}
${split(h2(t.certsTitle), rows(t.certs))}
${split(h2(t.factsTitle), rows(t.facts))}
${split(h2(t.contactTitle), contact)}`);

    for (const section of Object.keys(folders)) for (const p of posts[section][lang]) {
      const paired = posts[section][other].some((q) => q.slug === p.slug);
      // Photos live in static/photos/ and are written as photos/name.jpg in Markdown.
      add(`${section}/${p.slug}`, p.title, p.summary,
        (go, from) => {
          // Every ## heading gets an id and a line in the side list.
          const toc = [];
          const html = p.html
            .replaceAll('src="photos/', `loading="lazy" src="${asset(from, 'photos/')}`)
            .replace(/<h2>(.*?)<\/h2>/g, (_, inner) => `<h2 id="s${toc.push(inner.replace(/<[^>]+>/g, ''))}">${inner}</h2>`);
          const side = toc.length > 1 ? `<nav class="toc" aria-label="${esc(t.toc)}"><p>${esc(t.toc)}</p><ol>${toc.map((s, i) => `<li><a href="#s${i + 1}">${s}</a></li>`).join('')}</ol></nav>` : '';
          return `<article class="post"><header><p class="quiet">${meta(p)}</p>${h1(p.title)}</header>${side}<div class="prose">${html}</div></article>`;
        },
        paired ? undefined : section);
    }
  }
  return pages;
}
