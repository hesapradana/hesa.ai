import type { UIMessage } from "ai";
import { Message } from "./message";
import { useScrollToBottom } from "@/lib/hooks/use-scroll-to-bottom";
import { SparklesIcon as LucideSparkles } from "lucide-react";
import { motion } from "motion/react";

export const Messages = ({
  messages,
  isLoading,
  status,
}: {
  messages: UIMessage[];
  isLoading: boolean;
  status: "error" | "submitted" | "streaming" | "ready";
}) => {
  const [containerRef, endRef] = useScrollToBottom();
  
  // Show typing indicator when AI is thinking/generating
  const showTypingIndicator = isLoading && (status === "submitted" || status === "streaming");
  
  return (
    <div
      className="flex-1 h-full space-y-4 overflow-y-auto py-8"
      ref={containerRef}
    >
      <div className="max-w-xl mx-auto pt-8">
        {messages.map((m, i) => (
          <Message
            key={i}
            isLatestMessage={i === messages.length - 1}
            isLoading={isLoading}
            message={m}
            status={status}
          />
        ))}
        
        {/* Typing Indicator */}
        {showTypingIndicator && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full mx-auto px-4 group/message"
          >
            <div className="flex gap-4 w-full">
              <div className="size-8 flex items-center rounded-full justify-center ring-1 shrink-0 ring-border bg-background">
                <LucideSparkles size={14} />
              </div>
              <div className="flex items-center gap-1 py-2">
                <div className="flex gap-1">
                  <span className="size-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="size-2 rounded-full bg-muted-foreground/40 animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="size-2 rounded-full bg-muted-foreground/40 animate-bounce"></span>
                </div>
                <span className="text-sm text-muted-foreground ml-2">
                  {status === "submitted" ? "Hesa.AI sedang berpikir..." : "Hesa.AI sedang mengetik..."}
                </span>
              </div>
            </div>
          </motion.div>
        )}
        
        <div className="h-1" ref={endRef} />
      </div>
    </div>
  );
};
