import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Navbar = () => {
  return (
    <View className="flex-row items-center justify-between bg-blue-500 px-4 py-3 shadow-md">
      {/* Left Icon */}
      <TouchableOpacity>
        <Ionicons name="menu" size={28} color="white" />
      </TouchableOpacity>

      {/* Title */}
      <Text className="text-white text-xl font-bold">My App</Text>

      {/* Right Icon */}
      <TouchableOpacity>
        <Ionicons name="notifications-outline" size={28} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export default Navbar;
