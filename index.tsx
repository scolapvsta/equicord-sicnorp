/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */
import "./style.css";

import ErrorBoundary from "@components/ErrorBoundary";
import { classNameFactory } from "@utils/css";
import { sendMessage } from "@utils/discord";
import definePlugin from "@utils/types";
import type { Channel, IncomingCall } from "@vencord/discord-types";
import { findExportedComponentLazy, findStore } from "@webpack";
import { ChannelStore, IncomingCallStore, React, showToast, UserStore } from "@webpack/common";

const cl = classNameFactory("vc-sicnorp-");
const PhoneIcon = findExportedComponentLazy("PhoneCallIcon");
const handled = new WeakSet<IncomingCall>();

interface CallActions {
    stopRinging(channelId: string): Promise<unknown>;
}

interface ControlProps {
    channel?: Channel;
    onCallJoined?: () => void;
    iconComponent?: typeof PhoneIcon;
    label?: string;
    "aria-label"?: string;
    color?: string;
    onClick?: (event: React.MouseEvent) => void;
}

interface PadProps {
    className: string;
    channel: Channel;
    actions: CallActions;
    children: [React.ReactElement<ControlProps>, React.ReactNode, React.ReactElement<ControlProps>, ...React.ReactNode[]];
}

function warn(text: string) {
    showToast({ text, variant: "critical" });
}

function currentCall(id: string) {
    const store: typeof IncomingCallStore | null = IncomingCallStore ?? findStore("IncomingCallStore");
    return store?.getIncomingCalls().find(call => call.channel.id === id);
}

async function reply(event: React.MouseEvent, call: IncomingCall, actions: CallActions) {
    event.stopPropagation();
    if (!event.isTrusted || handled.has(call)) return;

    const id = call.channel.id;
    const user = UserStore.getCurrentUser()?.id;
    if (!user || currentCall(id) !== call) return;

    handled.add(call);
    try {
        await actions.stopRinging(id);
    } catch {
        handled.delete(call);
        warn("Rifiuto non confermato. Nessun messaggio inviato.");
        return;
    }

    try {
        const channel = ChannelStore.getChannel(id);
        if (UserStore.getCurrentUser()?.id !== user || !channel?.isPrivate()) {
            warn("Chat non disponibile. Nessun messaggio inviato.");
            return;
        }
        const result = await sendMessage(id, { content: "sicnorp" });
        if (result === false || result?.ok === false || result?.shouldClear === false)
            warn("Invio di «sicnorp» non confermato. Controlla la chat.");
    } catch {
        warn("Invio di «sicnorp» non confermato. Controlla la chat.");
    }
}

function NativePad({ className, children }: PadProps) {
    return <div className={className}>{children}</div>;
}

const Controls = ErrorBoundary.wrap((props: PadProps) => {
    const { channel, actions, children, className } = props;
    const [decline, video, accept, ...extras] = children;
    const call = currentCall(channel.id);
    if (!call || !channel.isPrivate() || typeof actions?.stopRinging !== "function"
        || typeof decline?.props?.onClick !== "function" || accept?.props?.channel?.id !== channel.id
        || typeof accept.props.onCallJoined !== "function" || typeof decline.type === "string")
        return <NativePad {...props} />;

    const Action = decline.type;
    const hint = channel.isGroupDM()
        ? "Sicnorp · Rifiuta e invia «sicnorp» al gruppo"
        : "Sicnorp · Rifiuta e invia «sicnorp» in chat";
    return (
        <div className={className}>
            <div className={cl("pad")}>
                <div className={cl("key", "decline")}>
                    <Action {...decline.props} iconComponent={PhoneIcon} />
                    <span aria-hidden="true">Declina</span>
                </div>
                <div className={cl("key", "accept")}>{accept}<span aria-hidden="true">Accetta</span></div>
                <div className={cl("key", "reply")}>
                    <Action
                        iconComponent={PhoneIcon}
                        color="join"
                        label={hint}
                        aria-label={hint}
                        onClick={event => reply(event, call, actions)}
                    />
                    <span aria-hidden="true">Sicnorp</span>
                </div>
                {(!!video || extras.length > 0) && <div className={cl("extra")}>{video}{extras}</div>}
            </div>
        </div>
    );
}, { fallback: ({ wrappedProps }) => <NativePad {...wrappedProps} /> });

export default definePlugin({
    name: "Sicnorp",
    description: "Aggiunge Sicnorp alle chiamate private in arrivo. Rifiuta e invia «sicnorp» nella chat della chiamata.",
    authors: [],
    enabledByDefault: true,
    patches: [{
        find: 'type:"INCOMING_CALL_MOVE"',
        replacement: {
            match: /"div",\{(?=className:.{0,95}?children:\[.{0,220}?RING_CALL_DECLINED.{0,125}?,(\i\.\i)\.stopRinging\((\i)\.id\))/,
            replace: "$self.Controls,{actions:$1,channel:$2,"
        }
    }],
    Controls
});
