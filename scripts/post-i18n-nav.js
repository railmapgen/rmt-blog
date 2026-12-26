'use strict';

/**
 * Hexo template_locals filter that scopes post prev/next navigation to the
 * current post's language.
 *
 * Design rationale:
 * - Hexo's built-in post generator sorts all posts globally by `-date` without
 *   considering `lang`. Because all 8 translations of an article share the same
 *   date, `post.prev` and `post.next` point to sibling translations of the same
 *   article (or cross-language neighbors at date-group boundaries). In RMT
 *   embedded mode this also triggers an immediate language-sync redirect back
 *   to the active RMT language, making prev/next links reload the current post.
 * - Running a `template_locals` filter at priority 20 (after Hexo's built-in
 *   `i18n` filter at default priority 10) fixes `page.prev` and `page.next` at
 *   the data layer without overriding Hexo's built-in `post` generator or
 *   modifying upstream `themes/ares` templates.
 * - Because Hexo creates a shallow copy for `locals.page` per rendered route
 *   and creates a fresh `site.posts` query after `locals.invalidate()`, keying
 *   the per-language cache in a `WeakMap` by `site.posts` avoids mutating
 *   Warehouse documents and stays compatible with `hexo server` rebuilds.
 */

const sortedPostsByLangCache = new WeakMap();

function getPostsByLang(postsQuery) {
    let byLang = sortedPostsByLangCache.get(postsQuery);
    if (byLang) {
        return byLang;
    }

    byLang = new Map();
    const sortedPosts = postsQuery
        .toArray()
        .slice()
        .sort(
            (a, b) =>
                b.date.valueOf() - a.date.valueOf() ||
                (a.slug || '').localeCompare(b.slug || '')
        );

    for (const post of sortedPosts) {
        if (!post.lang) {
            continue;
        }
        let list = byLang.get(post.lang);
        if (!list) {
            list = [];
            byLang.set(post.lang, list);
        }
        list.push(post);
    }

    sortedPostsByLangCache.set(postsQuery, byLang);
    return byLang;
}

hexo.extend.filter.register(
    'template_locals',
    function (locals) {
        const { page, site } = locals;
        if (!page || !page.__post || !page.lang || !site || !site.posts) {
            return locals;
        }

        const sameLangPosts = getPostsByLang(site.posts).get(page.lang);
        if (!sameLangPosts) {
            return locals;
        }

        const index = sameLangPosts.findIndex(
            post => (page._id && post._id === page._id) || post.path === page.path
        );
        if (index === -1) {
            return locals;
        }

        page.prev = index > 0 ? sameLangPosts[index - 1] : undefined;
        page.next = index < sameLangPosts.length - 1 ? sameLangPosts[index + 1] : undefined;
        return locals;
    },
    20
);
