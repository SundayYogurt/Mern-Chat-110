import { useEffect, useRef, useState } from "react";
import Topbar from "../components/Topbar";
import { Send, WifiOff, Image } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useAuthStore } from "../store/useAuthStore";

export default function HomeLayout() {

  const {
    getUsers,
    setSelectedUser,
    isUserLoading,
    selectedUser,
    users,
    messages,
    getMessage,
    subscribeToMessages,
    unsubscribeToMessages,
    sendMessage,
  } = useChatStore();

  const { onlineUsers, authUser } = useAuthStore();

  const messageRef = useRef(null);
  const fileInputRef = useRef(null);

  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onload = () => {
      setImagePreview(reader.result);
    };
  };

  const handleSendMessage = async (e) => {

    e.preventDefault();

    if (!text.trim() && !imagePreview) return;

    try {

      await sendMessage({
        text: text.trim(),
        file: imagePreview,
      });

      setText("");
      setImagePreview(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  useEffect(() => {

    if (selectedUser) {
      getMessage(selectedUser._id);
      subscribeToMessages();
    }

    return () => {
      unsubscribeToMessages();
    };

  }, [selectedUser?._id]);

  useEffect(() => {

    if (messageRef.current) {
      messageRef.current.scrollIntoView({
        behavior: "smooth",
      });
    }

  }, [messages]);

  const isSelectedUserOnline =
    selectedUser && onlineUsers.includes(selectedUser?._id);

  return (

    <div className="min-h-screen bg-base-200">

      <Topbar active="home" />

      <div className="mx-auto max-w-6xl px-4 py-6 space-y-4">

        {/* HEADER */}

        <div className="card bg-base-100 border border-base-300 shadow-sm">

          <div className="card-body flex items-center gap-4">

            {selectedUser && (
              <div className="avatar">
                <div className="w-10 rounded-full overflow-hidden">
                  {selectedUser.profilePic ? (
                    <img src={selectedUser.profilePic} />
                  ) : (
                    <div className="bg-neutral text-white w-full h-full flex items-center justify-center">
                      {selectedUser.fullname?.charAt(0)}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div>

              <div className="text-lg font-semibold">
                {selectedUser?.fullname || "General"}
              </div>

              <div className="text-sm text-base-content/60">
                สถานะ :
                <span className="ml-1 font-medium">
                  {isSelectedUserOnline ? "Online" : "Offline"}
                </span>
              </div>

            </div>

            <div className="ml-auto">

              {!isSelectedUserOnline && selectedUser && (
                <div className="badge badge-error gap-1">
                  <WifiOff size={14}/>
                  Disconnected
                </div>
              )}

            </div>

          </div>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4">

          {/* USER LIST */}

          <div className="card bg-base-100 border border-base-300 shadow-sm">

            <div className="card-body">

              <div className="font-semibold">
                Online ({onlineUsers.length - 1})
              </div>

              <div className="mt-4 space-y-2 max-h-[480px] overflow-y-auto">

                {isUserLoading && (
                  <div className="text-sm opacity-60">
                    Loading users...
                  </div>
                )}

                {users.map((user) => {

                  const isOnline = onlineUsers.includes(user._id);

                  return (

                    <div
                      key={user._id}
                      onClick={() => setSelectedUser(user)}
                      className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-base-200 ${
                        selectedUser?._id === user._id ? "bg-base-200" : ""
                      }`}
                    >

                      <div className="avatar">
                        <div className="w-8 rounded-full overflow-hidden bg-neutral text-white flex items-center justify-center">
                          {user.profilePic ? (
                            <img src={user.profilePic}/>
                          ) : (
                            user.fullname?.charAt(0)
                          )}
                        </div>
                      </div>

                      <div className="flex-1">

                        <div className="font-medium">
                          {user.fullname}
                        </div>

                        <div className="text-xs opacity-60">
                          {isOnline ? "Online" : "Offline"}
                        </div>

                      </div>

                      {isOnline && (
                        <div className="w-2 h-2 bg-green-500 rounded-full"/>
                      )}

                    </div>

                  );
                })}

              </div>

            </div>

          </div>

          {/* CHAT AREA */}

          {!selectedUser ? (

            <div className="card bg-base-100 border border-base-300 shadow-sm min-h-[600px] flex items-center justify-center">

              <div className="opacity-60">
                เลือกผู้ใช้เพื่อเริ่มแชท
              </div>

            </div>

          ) : (

            <div className="card bg-base-100 border border-base-300 shadow-sm min-h-[600px] flex flex-col">

              {/* MESSAGES */}

              <div className="flex-1 p-4 overflow-y-auto space-y-3">

                {messages.map((message, index) => {

                  const isMe = message.sender === authUser._id;

                  return (

                    <div
                      key={message._id || index}
                      className={`chat ${isMe ? "chat-end" : "chat-start"}`}
                      ref={index === messages.length - 1 ? messageRef : null}
                    >

                      {/* AVATAR */}

                      <div className="chat-image avatar">

                        <div className="w-10 rounded-full overflow-hidden bg-neutral text-white flex items-center justify-center">

                          {isMe ? (
                            authUser.profilePic ? (
                              <img src={authUser.profilePic}/>
                            ) : (
                              authUser.fullname?.charAt(0)
                            )
                          ) : (
                            selectedUser.profilePic ? (
                              <img src={selectedUser.profilePic}/>
                            ) : (
                              selectedUser.fullname?.charAt(0)
                            )
                          )}

                        </div>

                      </div>

                      {/* HEADER */}

                      <div className="chat-header text-xs opacity-50">

                        {isMe ? "You" : selectedUser.fullname}

                        <time className="ml-2">
                          {formatTime(message.createdAt)}
                        </time>

                      </div>

                      {/* BUBBLE */}

                      <div className="chat-bubble">

                        {message.text && (
                          <p>{message.text}</p>
                        )}

                        {message.file && (
                          <img
                            src={message.file}
                            className="mt-2 rounded-lg max-w-[200px]"
                          />
                        )}

                      </div>

                    </div>

                  );
                })}

              </div>

              {/* IMAGE PREVIEW */}

              {imagePreview && (

                <div className="px-4 pb-2">

                  <img
                    src={imagePreview}
                    className="w-32 rounded-lg"
                  />

                </div>

              )}

              {/* INPUT */}

              <form
                onSubmit={handleSendMessage}
                className="border-t p-4 flex gap-2"
              >

                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="input input-bordered flex-1"
                  placeholder="พิมพ์ข้อความ..."
                />

                <input
                  type="file"
                  accept="image/*"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                />

                <button
                  type="button"
                  className="btn btn-square"
                  onClick={() => fileInputRef.current.click()}
                >
                  <Image size={18}/>
                </button>

                <button
                  type="submit"
                  className="btn btn-neutral"
                >
                  <Send size={16}/>
                </button>

              </form>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}