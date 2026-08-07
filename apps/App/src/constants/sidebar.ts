
const ROUTES_WITHOUT_SIDEBAR = [
    "/templates/editor",
    "/project/:slug",
    "/i/login",
    "/compose/start"
];

const SIDEBAR_ITEM = [
    {
        name: 'Videos',
        pathname: ['/gallery', '/']
    },
    {
        name: 'Templates',
        pathname: ['/templates']
    },
    {
        name: 'Exports',
        pathname: ['/history-exports']
    }
];

export {
    ROUTES_WITHOUT_SIDEBAR,
    SIDEBAR_ITEM
}