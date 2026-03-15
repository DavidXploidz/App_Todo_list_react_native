import { View, Text, FlatList, KeyboardAvoidingView, Platform } from "react-native";
import "../global.css"
import { useState, useEffect } from "react";
import Toast from 'react-native-toast-message';
import TaskItem from "@/components/TaskItem";
import UserInfo from "@/components/UserInfo";
import InputTask from "@/components/InputTask";
import { Task } from "@/types/task";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
    
    const [task, setTask] = useState<string>('');
    const [list, setList] = useState<Task[]>([]);

    const handleClickAdd = () => {
        if (!task.trim()){
            Toast.show({ type: 'error', text1: 'Type a task first' });
            return;
        }
        setList([...list, {id: Date.now().toString(), title: task, completed: false}]);   
        setTask("");
    }

    const toggleTask = (id: string) => { 
        setList(list.map(task => task.id === id ? {...task, completed: !task.completed} : task)) 
    } 
    const deleteTask = (id: string) => { 
        setList(list.filter(task => task.id !== id)) 
    }

    const saveTasks = async (tasks: Task[]) => {
        try {
            await AsyncStorage.setItem("tasks", JSON.stringify(tasks));
        } catch (error) {
            console.log("Error saving tasks", error);
        }
    };

    const loadTasks = async () => {
        try {
            const storedTasks = await AsyncStorage.getItem("tasks");

            if (storedTasks) {
                setList(JSON.parse(storedTasks));
            }
        } catch (error) {
            console.log("Error loading tasks", error);
        }
    };

    useEffect(() => {
        loadTasks();
    }, []);

    useEffect(() => {
        saveTasks(list);
    }, [list]);

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View className="bg-[#f2f2f2] flex-1 p-4">
                <UserInfo />

                <Text className="text-slate-800 text-4xl uppercase font-bold">Manage your</Text>
                <Text className="uppercase text-slate-800 text-4xl font-bold">task with</Text>
                <Text className="text-purple-800 uppercase text-5xl font-bold mb-8">ease</Text>

                <FlatList
                    data={list}
                    keyboardShouldPersistTaps="handled"
                    renderItem={({ item }) => (
                        <TaskItem
                            task={item}
                            toggleTask={toggleTask}
                            deleteTask={deleteTask}
                        />
                    )}
                />

                <InputTask 
                    task={task}
                    setTask={setTask}
                    handleClickAdd={handleClickAdd}
                />

            </View>

            <Toast />
        </KeyboardAvoidingView>
    );
}