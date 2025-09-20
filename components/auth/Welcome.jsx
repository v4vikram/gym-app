// GymPassAuthScreen.js
import {
    ArrowRight,
    DumbbellIcon,
    Heart,
    Shield
} from "lucide-react-native";
import {
    Text,
    TouchableOpacity,
    View
} from "react-native";
// import { useAuthStore } from "../store/useAuthStore"; // Adjust path

const Welcome = ({setCurrentPage}) => {
  return (
     <View className="">
      {/* top bg */}
      <div
        className="w-full h-14"
        style={{ background: "linear-gradient(to right, #191a33, #9115ef)" }}
      />
      <div className="mt-10 mx-6">
        <div>
          <div className="relative">
            <div className="bg-g absolute left-0 top-0 w-full h-full rounded-b-3xl"></div>

            <div className="relative z-10 text-center text-white pb-14 pt-10">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
                <DumbbellIcon className="w-10 h-10" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Welcome to GymPass</h1>
              <p className="text-xl opacity-90 mb-6 px-10">
                Your fitness journey starts here
              </p>

              {/* Animated Features */}
              <div className="flex justify-center space-x-6 mb-6">
                {["🏋️‍♂️", "🧘‍♀️", "🏊‍♂️"].map((emoji, index) => (
                  <div
                    key={index}
                    className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-xl animate-bounce"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    {emoji}
                  </div>
                ))}
              </div>
            </div>

            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white rounded-full animate-pulse" />
              <div
                className="absolute top-32 right-16 w-16 h-16 border-2 border-white rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              />
              <div
                className="absolute bottom-20 left-16 w-12 h-12 border-2 border-white rounded-full animate-pulse"
                style={{ animationDelay: "2s" }}
              />
            </div>
          </div>

          {/* login sigun  */}
          <div className="w-full px-6">
            <TouchableOpacity
              onPress={() => setCurrentPage("register")}
              className="btn-g mt-6"
            >
              <Text className="text-white text-xl font-semibold mr-2">
                Get Started
              </Text>
              <ArrowRight size={20} color="white" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setCurrentPage("login")}
              className="py-5 px-6 rounded-2xl flex-row justify-center items-center mb-4 border-2 border-[#101828]"
            >
              <Text className="text-[#101828] text-xl font-semibold">
                Sign In
              </Text>
            </TouchableOpacity>
          </div>

          {/* Trust Indicators */}
          <div className="px-6 pb-4">
            <div className="flex justify-center items-center space-x-6 text-gray-400">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span className="text-sm">Secure</span>
              </div>

              <div className="flex items-center space-x-2">
                <Heart className="w-4 h-4" />
                <span className="text-sm">Trusted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </View>
  )
}

export default Welcome