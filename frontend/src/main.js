// One index.html serves two surfaces. The inline script in index.html has already decided which
// one this URL belongs to (html[data-surface]); load only that surface's code so the public
// website never downloads the client portal bundle, and vice versa.
if (document.documentElement.dataset.surface === 'site') {
    import('./site/main.js');
} else {
    import('./app/main.js');
}
