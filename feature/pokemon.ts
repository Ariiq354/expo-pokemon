import { infiniteQueryOptions, queryOptions } from "@tanstack/react-query";
import { ofetch } from "ofetch";
import { Pokemon, PokemonDetail } from "./types";

const baseURL = "https://pokeapi.co/api/v2";

export function getPokemon() {
  return infiniteQueryOptions({
    queryKey: ["pokemon"],
    queryFn: async ({ pageParam = 1 }) => {
      const list = await ofetch<Pokemon>("/pokemon", {
        baseURL,
        query: { limit: 10, offset: (pageParam - 1) * 10 },
      });

      const detailed = await Promise.all(
        list.results.map(async (pokemon) => {
          const details = await ofetch<PokemonDetail>(pokemon.url);
          return {
            name: pokemon.name,
            image: details.sprites.other["official-artwork"].front_default,
            type: details.types[0].type.name,
          };
        })
      );

      return {
        items: detailed,
        next: list.next,
      };
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.next) return undefined;

      const url = new URL(lastPage.next);
      const offset = parseInt(url.searchParams.get("offset") ?? "0");
      return offset / 10 + 1;
    },
  });
}

export function getPokemonByName(name: string) {
  return queryOptions({
    queryKey: ["pokemon", name],
    queryFn: async () => {
      const detail = await ofetch<PokemonDetail>(`/pokemon/${name}`, {
        baseURL,
      });

      return detail;
    },
  });
}
