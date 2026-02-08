import { FC } from "react";
import { MemberMeta } from "./Chat";

export const UserMessageRow: FC<{
  msg: any;
  isSelf: boolean;
  member?: MemberMeta;
  displayName: string;
  displayTitle: string;
  displayAvatar: string;
  time: Date;
}> = ({ msg, isSelf, member, displayName, displayTitle, displayAvatar, time }) => {
  const isHost = member?.role === "host";

  function getMsgText(msg: any): string {
    return (msg?.text ?? msg?.message ?? "").toString();
  }

  return (
    <div className={`flex gap-3 ${isSelf ? "flex-row-reverse" : "flex-row"}`}>
      <div className="shrink-0">
        {displayAvatar &&
        displayAvatar.startsWith &&
        displayAvatar.startsWith("http") ? (
          <img
            src={displayAvatar}
            alt={displayName}
            className="h-10 w-10 rounded-full object-cover"
          />
        ) : (
          <div className="bg-secondary flex h-10 w-10 items-center justify-center rounded-full text-xl">
            {displayAvatar}
          </div>
        )}
      </div>

      <div
        className={`min-w-0 flex-1 ${isSelf ? "items-end" : "items-start"} flex flex-col`}
      >
        <div
          className={`flex ${isSelf ? "flex-row" : "flex-row-reverse"} items-baseline gap-2`}
        >
          {isHost && (
            <span className="bg-primary/20 text-primary rounded-full px-1.5 py-0.5 text-xs font-medium">
              host
            </span>
          )}

          {member && !isHost && (
            <span className="rounded-full bg-green-400/20 px-1.5 py-0.5 text-xs font-medium text-green-400">
              listener
            </span>
          )}

          <div className={`flex flex-col ${isSelf ? "items-end" : "items-start"}`}>
            <span className="leading-none font-medium">{displayName}</span>
            <span className="text-muted-foreground text-[11px]">{displayTitle}</span>
          </div>
        </div>

        <div
          className={`mt-1 ${isSelf ? "items-end" : "items-start"} flex w-full min-w-0 flex-col`}
        >
          <p
            className={`max-w-[85%] rounded-lg px-3 py-2 text-sm [overflow-wrap:anywhere] break-all whitespace-pre-wrap ${
              isSelf
                ? "bg-primary/20 text-primary-foreground rounded-tr-none"
                : "bg-secondary/50 rounded-tl-none"
            }`}
          >
            {getMsgText(msg)}
          </p>

          <span className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
            {time.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}

            {msg?.status === "failed" && (
              <span className="text-destructive text-[10px] italic">Failed</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};
