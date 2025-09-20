import { Formik } from "formik";
import { ArrowLeft, Eye, EyeOff, Lock, Mail } from "lucide-react-native";
import { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const Login = ({ setCurrentPage }) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      onSubmit={async (values, { setErrors }) => {}}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => (
        <View className="flex-1 justify-center px-6">
          {/* Header */}
          <View className="flex-row items-center justify-between mb-6">
            <TouchableOpacity
              onPress={() => setCurrentPage("welcome")}
              className="p-2 bg-gray-200 rounded-full"
            >
              <ArrowLeft size={20} />
            </TouchableOpacity>
            <Text className="text-2xl font-bold text-gray-800">
              Welcome Back
            </Text>
            <View className="w-8" />
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-gray-700 mb-1">Email</Text>
            <View className="flex-row items-center border-2 border-gray-300 rounded-2xl px-4">
              <Mail size={20} color="gray" />
              <TextInput
                className="flex-1 px-2 py-3"
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={handleChange("email")}
                onBlur={handleBlur("email")}
                value={values.email}
              />
            </View>
            {touched.email && errors.email && (
              <Text className="text-red-500">{errors.email}</Text>
            )}
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-gray-700 mb-1">Password</Text>
            <View className="flex-row items-center border-2 border-gray-300 rounded-2xl px-4">
              <Lock size={20} color="gray" />
              <TextInput
                className="flex-1 px-2 py-3"
                placeholder="Enter password"
                secureTextEntry={!showPassword}
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                value={values.password}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </TouchableOpacity>
            </View>
            {touched.password && errors.password && (
              <Text className="text-red-500">{errors.password}</Text>
            )}
          </View>

          {/* Submit */}
          <TouchableOpacity
            onPress={handleSubmit}
            // disabled={isLoading}
            className="btn-g py-4 rounded-2xl mb-4"
          >
            {true ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-center">Sign In</Text>
            )}
          </TouchableOpacity>

          <Text className="text-center text-gray-600">
            Don’t have an account?{" "}
            <Text
              onPress={() => setCurrentPage("register")}
              className="text-primary font-bold"
            >
              Sign Up
            </Text>
          </Text>
        </View>
      )}
    </Formik>
  );
};

export default Login;
