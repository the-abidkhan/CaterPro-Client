
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

interface ChatMessage {
  role: "user" | "model";
  content: string;
}

interface ChatResponse {
  success: boolean;
  message?: string;
  data?: {
    answer: string;
  };
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content:
        "Hello! I'm CaterPro AI Assistant. Ask me anything about catering, menus, event planning, or food packages!",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const requestLock = useRef(false);

  const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading, isOpen]);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || requestLock.current) {
      return;
    }

    if (!API_URL) {
      toast.error("Server URL is not configured.");
      return;
    }

    requestLock.current = true;

    const userMessage: ChatMessage = {
      role: "user",
      content: trimmedMessage,
    };

    const previousHistory = messages.slice(1);

    setMessages((previous) => [
      ...previous,
      userMessage,
    ]);

    setMessage("");
    setIsLoading(true);

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, 45000);

    try {
      const response = await fetch(
        `${API_URL.replace(/\/$/, "")}/api/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: trimmedMessage,
            history: previousHistory,
          }),
          signal: controller.signal,
        }
      );

      const result: ChatResponse = await response.json();

      if (
        !response.ok ||
        !result.success ||
        !result.data?.answer
      ) {
        throw new Error(
          result.message || "Could not get an AI response."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "model",
          content: result.data!.answer,
        },
      ]);
    } catch (error) {
      setMessages((previous) => {
        const updatedMessages = [...previous];
        const lastMessage =
          updatedMessages[updatedMessages.length - 1];

        if (
          lastMessage?.role === "user" &&
          lastMessage.content === trimmedMessage
        ) {
          updatedMessages.pop();
        }

        return updatedMessages;
      });

      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        toast.error(
          "AI response timed out. Please try again."
        );
      } else {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.";

        toast.error(errorMessage);
      }
    } finally {
      clearTimeout(timeoutId);
      requestLock.current = false;
      setIsLoading(false);
    }
  };

  return (
    <div>
      {isOpen && (
        <div
          style={{
            position: "fixed",
            right: "24px",
            bottom: "95px",
            width: "min(380px, calc(100vw - 32px))",
            height: "min(520px, calc(100vh - 130px))",
            backgroundColor: "#FAF7F0",
            border: "1px solid #e5dfd2",
            borderRadius: "16px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.18)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: "#173D32",
              color: "#FAF7F0",
              padding: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: 700 }}>
                CaterPro AI Assistant
              </h3>
              <p style={{ fontSize: "12px", opacity: 0.8 }}>
                Your catering planning helper
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              style={{
                border: "none",
                background: "transparent",
                color: "#FAF7F0",
                fontSize: "24px",
                cursor: "pointer",
              }}
            >
              ×
            </button>
          </div>

          <div
            style={{
              flex: 1,
              overflowY: "auto",
              padding: "16px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {messages.map((chatMessage, index) => (
              <div
                key={index}
                style={{
                  alignSelf:
                    chatMessage.role === "user"
                      ? "flex-end"
                      : "flex-start",
                  maxWidth: "85%",
                  padding: "11px 13px",
                  borderRadius: "12px",
                  backgroundColor:
                    chatMessage.role === "user"
                      ? "#173D32"
                      : "#ebe6da",
                  color:
                    chatMessage.role === "user"
                      ? "#FAF7F0"
                      : "#242424",
                  fontSize: "13px",
                  lineHeight: 1.6,
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                }}
              >
                {chatMessage.content}
              </div>
            ))}

            {isLoading && (
              <div
                style={{
                  alignSelf: "flex-start",
                  backgroundColor: "#ebe6da",
                  color: "#242424",
                  padding: "11px 13px",
                  borderRadius: "12px",
                  fontSize: "13px",
                }}
              >
                Thinking...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              gap: "8px",
              padding: "12px",
              borderTop: "1px solid #e5dfd2",
              backgroundColor: "#fff",
            }}
          >
            <input
              type="text"
              value={message}
              onChange={(event) =>
                setMessage(event.target.value)
              }
              placeholder="Ask about catering..."
              maxLength={2000}
              disabled={isLoading}
              style={{
                flex: 1,
                minWidth: 0,
                border: "1px solid #d8d2c5",
                borderRadius: "8px",
                padding: "11px",
                fontSize: "13px",
                outlineColor: "#173D32",
                color: "#242424",
              }}
            />

            <button
              type="submit"
              disabled={isLoading || !message.trim()}
              style={{
                backgroundColor: "#173D32",
                color: "#FAF7F0",
                border: "none",
                borderRadius: "8px",
                padding: "0 15px",
                fontWeight: 600,
                cursor: isLoading ? "not-allowed" : "pointer",
                opacity:
                  isLoading || !message.trim() ? 0.6 : 1,
              }}
            >
              {isLoading ? "..." : "Send"}
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label="Open AI assistant"
        style={{
          position: "fixed",
          right: "24px",
          bottom: "24px",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          backgroundColor: "#173D32",
          color: "#FAF7F0",
          border: "2px solid #C6A15B",
          boxShadow: "0 5px 18px rgba(0,0,0,0.2)",
          fontSize: "25px",
          cursor: "pointer",
          zIndex: 1001,
        }}
      >
        {isOpen ? "×" : "✦"}
      </button>
    </div>
  );
}
