import { WebPlugin } from '@capacitor/core';

import type {
  ActivityInfo,
  ActivityStateChangedEvent,
  EndOptions,
  LiveActivitiesPlugin,
  PushTokenResult,
  PushTokenUpdatedEvent,
  StartOptions,
  UpdateOptions,
} from './definitions';
import type { PluginListenerHandle } from '@capacitor/core';

export class LiveActivitiesWeb extends WebPlugin implements LiveActivitiesPlugin {
  async checkPermissions(): Promise<{ notifications: 'granted' | 'denied' | 'prompt' }> {
    return { notifications: 'granted' };
  }

  async requestPermissions(): Promise<{ notifications: 'granted' | 'denied' | 'prompt' }> {
    return { notifications: 'granted' };
  }

  async isSupported(): Promise<{ supported: boolean }> {
    return { supported: false };
  }

  async areActivitiesEnabled(): Promise<{ enabled: boolean }> {
    return { enabled: false };
  }

  async start(_options: StartOptions): Promise<{ activityId: string }> {
    throw this.unimplemented('Live Activities are not supported on web.');
  }

  async update(_options: UpdateOptions): Promise<void> {
    throw this.unimplemented('Live Activities are not supported on web.');
  }

  async end(_options: EndOptions): Promise<void> {
    throw this.unimplemented('Live Activities are not supported on web.');
  }

  async getActiveActivities(): Promise<{ activities: ActivityInfo[] }> {
    return { activities: [] };
  }

  async getPushToken(_options: { activityId: string }): Promise<PushTokenResult> {
    return { token: null, type: null };
  }

  async addListener(
    _eventName: 'activityStateChanged' | 'pushTokenUpdated',
    _listenerFunc: (event: ActivityStateChangedEvent | PushTokenUpdatedEvent) => void,
  ): Promise<PluginListenerHandle> {
    return { remove: async () => {} };
  }

  async removeAllListeners(): Promise<void> {}
}
