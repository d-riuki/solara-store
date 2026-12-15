import seed from "../db.json";

const base = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");

export const demoMode = import.meta.env.PROD && !base;

const storageKey = "solara.products.v1";

export async function request(path, options = {}) {
  if (!demoMode) {
    return fetch((base || "http://localhost:3001") + path, options);
  }

  return demoRequest(path, options);
}

export async function demoRequest(
  path,
  { method = "GET", body, signal } = {}
) {
  signal?.throwIfAborted();

  if (path === "/store_info") {
    return Response.json(seed.store_info);
  }

  const products =
    JSON.parse(localStorage.getItem(storageKey)) ?? [...seed.products];

  if (method === "GET") {
    return Response.json(products);
  }

  let result;

if (method === "POST") {
  result = {
    ...JSON.parse(body),
    id: crypto.randomUUID(),
  };

  products.push(result);

  localStorage.setItem(storageKey, JSON.stringify(products));

  return Response.json(result);
}

if (method === "PATCH") {
  const id = path.split("/").pop();

  const index = products.findIndex(
    (product) => String(product.id) === id
  );

  if (index === -1) {
    return new Response(null, { status: 404 });
  }

  result = {
    ...products[index],
    ...JSON.parse(body),
    id: products[index].id,
  };

  products[index] = result;

  localStorage.setItem(storageKey, JSON.stringify(products));

  return Response.json(result);
}

if (method === "DELETE") {
  const id = path.split("/").pop();

  const index = products.findIndex(
    (product) => String(product.id) === id
  );

  if (index === -1) {
    return new Response(null, { status: 404 });
  }

  result = products.splice(index, 1)[0];

  localStorage.setItem(storageKey, JSON.stringify(products));

  return Response.json(result);
}

return new Response(null, { status: 405 });
}
