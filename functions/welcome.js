/* The landing page has one address: quill.verticalguild.com */
export const onRequest = () => new Response(null, { status: 301, headers: { location: 'https://quill.verticalguild.com/', 'cache-control': 'public, max-age=3600' } });
