import { colorByType } from "@/feature/constants";
import { getPokemon } from "@/feature/pokemon";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Link } from "expo-router";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

export default function Index() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(getPokemon());

  const pokemons = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <View className="px-8 flex-1 bg-white">
      <FlatList
        data={pokemons}
        numColumns={2}
        contentContainerClassName="flex-row flex-wrap justify-between "
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Link
            href={{
              pathname: "/detail",
              params: { name: item.name, type: item.type },
            }}
            key={item.name}
            style={{ backgroundColor: colorByType[item.type] + 50 }}
            className=" m-2 rounded-3xl p-2"
          >
            <View>
              <Image className="w-40 h-40" source={{ uri: item.image }} />
              <Text className="text-center font-bold text-lg text-blue-900">
                {item.name}
              </Text>
              <Text className="text-center text-lg text-blue-900/80">
                {item.type}
              </Text>
            </View>
          </Link>
        )}
        onEndReached={() => {
          if (hasNextPage) fetchNextPage();
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponentClassName="w-full my-4"
        ListFooterComponent={
          isFetchingNextPage ? <ActivityIndicator size="large" /> : null
        }
      />
    </View>
  );
}
