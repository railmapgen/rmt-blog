'use strict';

/**
 * Scopes post prev/next navigation to the current post's language.
 *
 * Problem:
 * Hexo's built-in post generator sorts all posts globally by `-date` without
 * considering `lang`. Because translations of the same article share the same
 * date, `post.prev` and `post.next` end up pointing to other language versions
 * of the same article (or cross-language neighbors). In RMT embedded mode,
 * navigating to another language also triggers a language-sync redirect back
 * to the active RMT language, making prev/next links reload the current post.
 *
 * Solution:
 * Registers a Hexo `template_locals` filter at priority 20 (after Hexo's
 * built-in `i18n` filter). For each rendered post, it groups `site.posts` by
 * `lang`, sorts each language's posts by `-date` with `slug` as a tie-breaker
 * (cached per `site.posts` instance in a `WeakMap`), and reassigns `page.prev`
 * and `page.next` to the adjacent posts in the same language.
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
