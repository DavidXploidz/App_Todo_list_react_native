import { View, Text} from "react-native"

export default function UserInfo() {
    return (
        <View className="flex flex-row items-center gap-5 mb-8">
            <View className="w-20 h-20 border bg-slate-100 border-slate-400 rounded-full flex items-center justify-center">
                <Text className="text-3xl font-bold text-slate-500">DA</Text>
            </View>
            <View>
                <Text className="text-slate-500 text-xl">Good Morning</Text>
                <Text className="text-3xl font-semibold text-slate-800">David Adame</Text>
            </View>
        </View>
    )
}
