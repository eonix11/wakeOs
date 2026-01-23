import { TimelineEvent } from "@/components/Timeline";
import { AttentionState } from "@/components/WakeHome";
import { supabase } from "./supabase";

export async function analytics(): Promise<any> {
    const todayStartOfDay = new Date();
    todayStartOfDay.setUTCHours(0, 0, 0, 0);

    const todayEndOfDay = new Date();
    todayEndOfDay.setUTCHours(23, 59, 59, 999);

    let { data: attention_events, error } = await supabase
        .from('attention_events')
        .select("*")
        // Filters
        .gt('timestamp', todayStartOfDay.toISOString())
        .lt('timestamp', todayEndOfDay.toISOString())
        .order('timestamp', { ascending: false })

    console.log(attention_events);

    if (!attention_events) {
        return {
            dayEvents: [],
            todaysWakeps: 0
        }
    }

    const wakeUps = calculateWakeUps(attention_events)

    return {
        dayEvents: attention_events,
        todaysWakeups: wakeUps
    }

}

function calculateWakeUps(events: TimelineEvent[]): number {
    if (events.length === 0) return 0;

    // Ensure time order (Supabase does not guarantee it)
    const sorted = [...events].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );

    let wakeUps = 0;
    let prevState: AttentionState | null = null;

    for (const e of sorted) {
        if (
            e.state === "CENTER" &&
            (prevState === "INNER" || prevState === "OUTER")
        ) {
            wakeUps++;
        }

        prevState = e.state;
    }

    return wakeUps;
}

// function calculateSleepTimeAndWakeTime() {

// }

export function timeAgo(timestamp: string) {
    const now = Date.now()
    const then = new Date(timestamp).getTime()

    const diffSeconds = Math.floor((now - then) / 1000)

    if (diffSeconds < 10) return "just now"
    if (diffSeconds < 60) return `${diffSeconds}s ago`

    const diffMinutes = Math.floor(diffSeconds / 60)
    if (diffMinutes < 60) return `${diffMinutes}m ago`

    const diffHours = Math.floor(diffMinutes / 60)
    if (diffHours < 24) return `${diffHours}h ago`

    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
}
