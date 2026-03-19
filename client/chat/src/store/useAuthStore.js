import { create } from "zustand";
import api from "../services/api";
import { toast } from "react-hot-toast";
import { io } from "socket.io-client";

export const useAuthStore = create((set, get) => ({
  authUser: null,
  socket: null,
  onlineUsers: [],

  isCheckingAuth: true,
  isRegistering: false,
  isLogging: false,
  isUpdatingProfile: false,

  checkAuth: async () => {
    try {
      const response = await api.get("/user/check");

      set({ authUser: response.data });

      get().connectSocket();
    } catch (error) {
      console.log("Check auth error:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  register: async (data) => {
    set({ isRegistering: true });

    try {
      const response = await api.post("/user/register", data);

      set({ authUser: response.data });

      get().connectSocket();

      toast.success("สมัครสมาชิกสำเร็จ");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "เกิดข้อผิดพลาดในการสมัครสมาชิก"
      );
    } finally {
      set({ isRegistering: false });
    }
  },

  login: async (data) => {
    set({ isLogging: true });

    try {
      const response = await api.post("/user/login", data);

      get().disconnectSocket();

      set({ authUser: response.data });

      get().connectSocket();

      return response.data;
    } catch (error) {
      const msg =
        error?.response?.data?.message || "เกิดข้อผิดพลาดในการเข้าสู่ระบบ";

      set({ authUser: null });

      throw new Error(msg);
    } finally {
      set({ isLogging: false });
    }
  },

  logout: async () => {
    try {
      const response = await api.post("/user/logout");

      get().disconnectSocket();

      set({
        authUser: null,
        socket: null,
        onlineUsers: [],
      });

      toast.success(response.data.message);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "เกิดข้อผิดพลาดในการออกจากระบบ"
      );
    }
  },

  updateProfile: async (data) => {
  set({ isUpdatingProfile: true });

  try {
    const isFormData = data instanceof FormData;

    const response = await api.put("/user/update-profile", data, {
      headers: isFormData
        ? { "Content-Type": "multipart/form-data" }
        : { "Content-Type": "application/json" },
    });

    set({ authUser: response.data.user });

    toast.success("อัปเดตโปรไฟล์สำเร็จ");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "เกิดข้อผิดพลาดในการอัปเดตโปรไฟล์"
    );
  } finally {
    set({ isUpdatingProfile: false });
  }
},

  connectSocket: () => {
  const { authUser, socket } = get();

  if (!authUser) return;

  if (socket?.connected) return;

  const socketURL = import.meta.env.VITE_SOCKET_URL;
    console.log(import.meta.env.VITE_SOCKET_URL);
  console.log("Connecting socket...");
  console.log("socketURL:", socketURL);
  console.log("userId:", authUser._id);

  const newSocket = io(socketURL, {
    query: {
      userId: authUser._id,
    },
  });

  newSocket.on("connect", () => {
    console.log("✅ Socket connected:", newSocket.id);
  });

  newSocket.on("getOnlineUsers", (users) => {
    console.log("📡 Online users received:", users);
    set({ onlineUsers: users });
  });

  newSocket.on("connect_error", (err) => {
    console.log("❌ Socket error:", err.message);
  });

  set({ socket: newSocket });
},

  disconnectSocket: () => {
    const { socket } = get();

    if (socket?.connected) {
      socket.disconnect();
    }
  },
}));