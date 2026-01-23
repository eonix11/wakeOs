import { supabase } from '@/lib/supabase'
import { Session } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, View } from 'react-native'
import 'react-native-url-polyfill/auto'

import { AfterEvent } from '@/components/AfterEvent'
import Auth from '@/components/auth'
import { BeforeAction } from '@/components/BeforeAction'
import { Timeline, TimelineEvent } from '@/components/Timeline'
import { WakeDashboard } from '@/components/WakeDashboard'
import { AttentionState, Trigger, WakeHome } from '@/components/WakeHome'
import { analytics, timeAgo } from '@/lib/helper'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  console.log('SESSION', session)
  // App State
  const [currentState, setCurrentState] = useState<AttentionState | undefined>(undefined);
  const [lastWakeUpTime, setLastWakeUpTime] = useState<string | undefined>(undefined);
  const [wakeUpsToday, setWakeUpsToday] = useState(0);
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [note, setNote] = useState<string | undefined>("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })

    // Cleanup subscription on unmount
    return () => {
      subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (!session) return

    const init = async () => {
      const { dayEvents, todaysWakeups } = await analytics()
      console.log('DAY EVENTS', dayEvents)
      setEvents(dayEvents)
      setWakeUpsToday(todaysWakeups)
      setCurrentState(dayEvents[0].state)
      const lastWake = timeAgo(dayEvents[0].timestamp)
      setLastWakeUpTime(lastWake)
    }

    init()
  }, [session])

  useEffect(() => {
    if (!session) return

    const channel = supabase
      .channel('attention-events')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'attention_events',
          filter: `user_id=eq.${session.user.id}`,
        },
        (payload) => {
          console.log('Change received!=========', payload)

          const row = payload.new

          const event: TimelineEvent = {
            user_id: row.user_id,
            timestamp: row.timestamp,
            state: row.state,
            trigger: row.trigger,
            note: row.note,
          }

          setEvents(prev => {
            // Prevent duplicates from optimistic insert
            if (prev.some(e => e.timestamp === event.timestamp && e.state === event.state)) {
              return prev
            }
            return [event, ...prev]
          })
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [session])

  const handleStateSelect = async (newState: AttentionState, trigger?: Trigger, note?: string) => {
    const now = new Date();
    const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    // Check for "Wake Up" condition (Inner/Outer -> Center)
    if (newState === 'CENTER' && (currentState === 'INNER' || currentState === 'OUTER')) {
      setWakeUpsToday(prev => prev + 1);
    }

    setCurrentState(newState);
    setLastWakeUpTime('Just now');

    const { data, error } = await supabase
      .from('attention_events')
      .insert([
        { user_id: session?.user.id, state: newState, trigger: trigger, note: note },
      ])
      .select()

  };

  const handleBeforeAction = () => {
    handleStateSelect('CENTER', 'before_action', note);
    // In a real app, this might log "trigger: before_action" specifically
  };

  const handleAfterEvent = () => {
    handleStateSelect('CENTER', 'after_event', note);
    // For prototype, just toggle a simple state, or we could open a picker modal.
    // Spec says: "Tap -> app opens state picker". 
    // For this single-screen demo, we'll just log it as an interaction for now 
    // or arguably do nothing until the user picks from the main buttons. 
    // Let's assume it brings attention to the main picker.
    console.log('Open picker requested');
  };

  if (!session) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <Auth />
      </SafeAreaView>
    )
  }


  if (session && session.access_token) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <WakeHome
            onStateSelect={handleStateSelect}
            lastState={currentState}
            lastWakeUpTime={lastWakeUpTime}
            wakeUpsToday={wakeUpsToday}
          />

          <View style={styles.floatingRow}>
            <BeforeAction onPress={handleBeforeAction} note={note} setNote={(n: string) => setNote(n)} />
            <AfterEvent onPress={handleAfterEvent} note={note} setNote={(n: string) => setNote(n)} />
          </View>

          <Timeline events={events} />

          <WakeDashboard wakeUpsToday={wakeUpsToday} />

          {/* <SleepMap /> */}

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    )
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  floatingRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
    paddingHorizontal: 40,
  },
});