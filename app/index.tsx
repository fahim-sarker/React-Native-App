import { useRouter } from "expo-router";
import React from "react";
import { Text, View, TouchableOpacity, ScrollView, Image } from "react-native";

export default function Home() {
  const router = useRouter();
  return (
    <ScrollView className="flex-1 bg-white">
      {/* Header */}
      <View className="bg-blue-500 p-5 shadow-md">
        <Text className="text-white text-3xl font-bold">My App</Text>
        <Text className="text-blue-100 mt-1 text-lg">Welcome back!</Text>
      </View>

      {/* Welcome Section */}
      <View className="p-5 items-center">
        <Text className="text-2xl font-bold text-gray-800 mb-3">
          Hello, User!
        </Text>
        <Text className="text-gray-500 text-center mb-5">
          Explore the app and check out all features.
        </Text>

        {/* Buttons */}
        <View className="flex-row space-x-4">
          <TouchableOpacity className="bg-blue-500 px-6 py-3 rounded-full shadow-md">
            <Text className="text-white font-bold">Get Started</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-gray-200 px-6 py-3 rounded-full shadow-md">
            <Text className="text-gray-700 font-bold" onPress={() => router.push("/about")}>Learn More</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Cards Section */}
      <View className="p-5">
        <Text className="text-xl font-bold text-gray-800 mb-3">Features</Text>

        <View className="space-y-4">
          {/* Card 1 */}
          <View className="bg-white p-4 rounded-xl shadow-md flex-row items-center">
            <Image
              source={{ uri: "https://via.placeholder.com/50" }}
              className="w-12 h-12 rounded-full mr-4"
            />
            <View>
              <Text className="font-bold text-gray-800">Feature One</Text>
              <Text className="text-gray-500">Description of feature one.</Text>
            </View>
          </View>

          {/* Card 2 */}
          <View className="bg-white p-4 rounded-xl shadow-md flex-row items-center">
            <Image
              source={{ uri: "https://via.placeholder.com/50" }}
              className="w-12 h-12 rounded-full mr-4"
            />
            <View>
              <Text className="font-bold text-gray-800">Feature Two</Text>
              <Text className="text-gray-500">Description of feature two.</Text>
            </View>
          </View>

          {/* Card 3 */}
          <View className="bg-white p-4 rounded-xl shadow-md flex-row items-center">
            <Image
              source={{ uri: "https://via.placeholder.com/50" }}
              className="w-12 h-12 rounded-full mr-4"
            />
            <View>
              <Text className="font-bold text-gray-800">Feature Three</Text>
              <Text className="text-gray-500">Description of feature three.</Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
