import { View, Pressable, Text, TextInput } from "react-native"

type InputTaskProps = {
    task: string,
    setTask: (value: string) => void
    handleClickAdd: () => void
}

export default function InputTask({ task, setTask, handleClickAdd }: InputTaskProps) {
    return (
        <View className="shadow-sm bg-[#fafafa] rounded-2xl flex flex-row justify-between items-center gap-2 p-2">
            <TextInput
                className="text-slate-800 text-2xl bg-transparent h-full flex-1"
                placeholder="Add a new task..."
                placeholderTextColor="#a1a1a1"
                value={task}
                onChangeText={setTask}
                onSubmitEditing={handleClickAdd}
            />
            <Pressable className="w-16 h-16 rounded-full bg-purple-800 flex items-center justify-center" onPress={handleClickAdd}>
                <Text className="text-white text-5xl">+</Text>
            </Pressable>
        </View>
    )
}
