export const mockProducts = [
  {
    id: 1,
    name: "100W Solar Flood Light",
    category: "Solar Lights",
    description: "Outdoor solar-powered LED flood light.",
    price: 4500,
    stock: 25,
    image: "",
  },
  {
    id: 2,
    name: "500Wh Portable Power Station",
    category: "Solar Generators",
    description: "Portable backup power for small electronics.",
    price: 45000,
    stock: 8,
    image: "",
  },
  {
    id: 3,
    name: "200W Monocrystalline Panel",
    category: "Solar Panels",
    description: "Solar panel for small installations.",
    price: 12000,
    stock: 20,
    image: "",
  },
];

export const mockStore = {
  id: 1,
  name: "Solara",
  tagline: "Powering a brighter tomorrow",
  description: "Reliable and affordable solar energy solutions.",
  location: "Nairobi, Kenya",
  currency: "KES",
};

export function mockResponse(data, ok = true) {
  return Promise.resolve({
    ok,
    json: async () => data,
  });
}