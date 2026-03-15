import { View, Pressable, Text } from "react-native"
import Feather from '@expo/vector-icons/Feather';
import FontAwesome from '@expo/vector-icons/FontAwesome';

type TaskItemProps = {
    task: {
        id: string
        title: string
        completed: boolean
    }
    toggleTask: (id: string) => void
    deleteTask: (id: string) => void
}

export default function TaskItem({ toggleTask, deleteTask, task }: TaskItemProps) {
    return (
        <View className="mb-3 flex flex-row items-start gap-2 p-4 border border-slate-300 rounded-2xl bg-[#fafafa]">
            <Pressable onPress={() => toggleTask(task.id)} className={`w-10 h-10 rounded-full border ${task.completed ? 'bg-purple-200 border-purple-800' : 'bg-slate-100 border-slate-400'} flex items-center justify-center`}>
                {task.completed && <Feather name="check" size={24} color="#6e11b0" />}
            </Pressable>
            <Text className={`text-slate-600 text-2xl flex-1 font-medium px-5 ${task.completed ? 'line-through opacity-50' : ''}`}>{task.title}</Text>
            <Pressable onPress={() => deleteTask(task.id)} className={`w-10 h-10 rounded-full flex items-center justify-center`}>
                <FontAwesome name="trash-o" size={24} color="#96acc4" />
            </Pressable>
        </View>
    )
}
