export default async function request(method, endpoint, body) {
  const token = window.localStorage.getItem('auth_token');

  const options = {
    method: method,
    headers: {
      authorization: token ? `Bearer ${token}` : null,
      accept: "application/json",
      'Content-Type': 'application/json'
    }
  };
  if (method != "GET") options['body'] = JSON.stringify(body);

  try {
    const req = await fetch('http://localhost:3001' + endpoint, options);
    if (req.ok) {
      const contentType = req.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1)
        return await req.json();
    } else {
      const contentType = req.headers.get("content-type");
      if (contentType && contentType.indexOf("application/json") !== -1) {
        const response = await req.json();
        console.log(response);
        // return {
        //   error: { status: req.status, details: response },
        // };
        return response;
      }

      return { error: { status: req.status } };
    }
  } catch (e) {
    console.log(e);
    return { error: e };
  }
}
