// Polyfills vêm primeiro
import "whatwg-fetch";
import { TextEncoder, TextDecoder } from "util";

(global as any).TextEncoder = TextEncoder;
(global as any).TextDecoder = TextDecoder as any;

// Depois os testes e libs
import "@testing-library/jest-dom";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

// Configuração do mock server
const server = setupServer(
  http.get("https://pokeapi.co/api/v2/pokemon", () =>
    HttpResponse.json({
      results: [
        { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
      ],
      next: null,
    })
  ),
  http.get("https://pokeapi.co/api/v2/pokemon/1/", () =>
    HttpResponse.json({
      id: 1,
      name: "bulbasaur",
      sprites: { front_default: "http://fakeimg/bulbasaur.png" },
      types: [{ type: { name: "grass" } }],
      moves: [],
      abilities: [],
    })
  )
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

export { server };
