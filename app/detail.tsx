import { colorByType } from "@/feature/constants";
import { getPokemonByName } from "@/feature/pokemon";
import { PokemonDetail } from "@/feature/types";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";

export default function Details() {
  const params = useLocalSearchParams<{ name: string; type: string }>();
  const { data, isLoading, isError } = useQuery(getPokemonByName(params.name!));

  // safest temp header color
  const headerColor = data?.types?.[0]?.type?.name
    ? colorByType[data.types[0].type.name]
    : (colorByType[params.type] ?? "#ccc");

  return (
    <>
      <Stack.Screen
        options={{
          title: "Details",
          headerStyle: { backgroundColor: headerColor + "70" },
        }}
      />

      {isLoading && (
        <View
          style={{ backgroundColor: headerColor + 33 }}
          className="flex-1 justify-center items-center"
        >
          <ActivityIndicator size="large" />
        </View>
      )}

      {isError && (
        <View className="flex-1 justify-center items-center">
          <Text>Error loading</Text>
        </View>
      )}

      {!isLoading && !isError && <DetailContent data={data!} />}
    </>
  );
}

function DetailContent({ data }: { data: PokemonDetail }) {
  const pokemon = data;
  const mainType = pokemon.types[0].type.name;
  const bg = colorByType[mainType];

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{ paddingBottom: 40 }}
      style={{ backgroundColor: bg + "33" }}
    >
      {/* TOP IMAGE */}
      <View className="items-center mt-10">
        <Image
          source={{
            uri: pokemon?.sprites.other["official-artwork"].front_default,
          }}
          style={{ width: 250, height: 250 }}
        />
      </View>

      {/* NAME + ID */}
      <View className="mt-4 items-center">
        <Text className="text-4xl font-bold capitalize text-gray-900">
          {pokemon?.name}
        </Text>
        <Text className="text-lg text-gray-700">
          #{pokemon?.id.toString().padStart(3, "0")}
        </Text>
      </View>

      {/* TYPES */}
      <View className="flex-row justify-center mt-4">
        {pokemon?.types.map((t) => (
          <View
            key={t.type.name}
            style={{ backgroundColor: colorByType[t.type.name] }}
            className="px-4 py-2 rounded-full mx-2"
          >
            <Text className="text-white font-semibold capitalize">
              {t.type.name}
            </Text>
          </View>
        ))}
      </View>

      {/* ABOUT SECTION */}
      <View className="mt-8 px-6">
        <Text className="text-2xl font-bold text-gray-900 mb-2">About</Text>

        <View className="flex-row justify-between bg-white p-4 rounded-xl shadow">
          <View className="items-center">
            <Text className="text-gray-700 font-semibold">Height</Text>
            <Text className="text-gray-900">{pokemon!.height / 10} m</Text>
          </View>

          <View className="items-center">
            <Text className="text-gray-700 font-semibold">Weight</Text>
            <Text className="text-gray-900">{pokemon!.weight / 10} kg</Text>
          </View>
        </View>
      </View>

      {/* ABILITIES */}
      <View className="mt-8 px-6">
        <Text className="text-2xl font-bold text-gray-900 mb-2">Abilities</Text>
        <View className="bg-white p-4 rounded-xl shadow">
          {pokemon?.abilities.map((a) => (
            <Text
              key={a.ability.name}
              className="capitalize text-gray-800 text-lg my-1"
            >
              • {a.ability.name}
            </Text>
          ))}
        </View>
      </View>

      {/* STATS */}
      <View className="mt-8 px-6 mb-8">
        <Text className="text-2xl font-bold text-gray-900 mb-2">Stats</Text>

        {pokemon?.stats.map((s) => (
          <View key={s.stat.name} className="mb-3">
            <Text className="capitalize text-gray-800">
              {s.stat.name} — {s.base_stat}
            </Text>

            <View className="w-full h-3 bg-gray-200 rounded-full mt-1">
              <View
                style={{
                  width: `${(s.base_stat / 150) * 100}%`,
                  backgroundColor: colorByType[mainType],
                }}
                className="h-3 rounded-full"
              />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
