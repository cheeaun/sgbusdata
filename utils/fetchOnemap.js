const fetch = require('./fetch');

const USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// The private `getBusRoutes` endpoint returns 401 "Session required" without
// the `om_session` cookie that `https://www.onemap.gov.sg/bus` sets. Prime it
// once and reuse it for every OneMap request.
let cookiePromise;

const getSessionCookie = () => {
  if (!cookiePromise) {
    cookiePromise = fetch('https://www.onemap.gov.sg/bus', {
      returnResponse: true,
      headers: { 'user-agent': USER_AGENT },
    }).then(({ headers }) => {
      const setCookie = headers['set-cookie'] || [];
      return setCookie.map((cookie) => cookie.split(';')[0]).join('; ');
    });
  }
  return cookiePromise;
};

module.exports = async (url, opts = {}) => {
  const cookie = await getSessionCookie();
  return fetch(url, {
    ...opts,
    headers: {
      'user-agent': USER_AGENT,
      referer: 'https://www.onemap.gov.sg/bus',
      ...opts.headers,
      cookie,
    },
  });
};
