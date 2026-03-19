import {create} from "zustand";
import api from "../services/api";
import {toast} from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";


export const useChatStore = create((set, get) => ({
    users: [],
    messages: [],
    selectedUser: null,
    isUserLoading: false,
    isMessageLoading: false,
    getUsers: async() => {
        set({isUserLoading: true});
        try {
            const response = await api.get("/message/users");
            console.log("API RESPONSE:", response.data);
            set({users: response.data.filteredUsers});
        } catch (error) {
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาดในการโหลดผู้ใช้");
        } finally {
            set({isUserLoading: false});
        }
    },
    sendMessage: async (messageData) => {
        const { selectedUser, messages } = get();
        try {
            const response = await api.post("/message/send/" + selectedUser._id, messageData);
            set({ messages: [...messages, response.data.savedMessage] });
        } catch (error) {
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาดในการส่งข้อความ");
        }
    },
    getMessage: async (userId) => {
        set({isMessageLoading: true});
        try {
            const response = await api.get(`/message/${userId}`);
            set({ messages: response.data.message });
        } catch (error) {
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาดในการโหลดข้อความ");
        } finally {
            set({isMessageLoading: false});
        }
    },

    setSelectedUser: (selectedUser) => set({ selectedUser }),

    subscribeToMessages: () => {
        const { selectedUser } = get();
        if(!selectedUser) return;

        const socket = useAuthStore.getState().socket;
        socket.on("newMessage", (newMessage) => {
            const isMessageSendFromSelectedUser = newMessage.sender === selectedUser._id;
            if(!isMessageSendFromSelectedUser) return;

            set({ messages: [...get().messages, newMessage] });

        })
    },

    unsubscribeToMessages: () => {
        const socket = useAuthStore.getState().socket;
        socket.off("newMessage");
    }
}))