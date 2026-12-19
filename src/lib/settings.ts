import { version } from '$app/env';
import { PUBLIC_ADAPTER } from '$app/env/public';
import type { ThinkLevel } from '#lib/chat/ollama.js';
import type { Locale } from '#lib/paraglide/runtime.js';

import type { HollamaMetadata } from '../routes/api/metadata/+server';

export interface Model {
	serverId: string;
	name: string;
	size?: number;
	parameterSize?: string;
	modifiedAt?: Date;
}

export interface Settings {
	models: Model[];
	lastUsedModels: Model[];
	lastUpdateCheck: number | null;
	autoCheckForUpdates: boolean;
	userTheme: 'light' | 'dark';
	userLanguage: Locale | null;
	userFontSize?: number;
	sidebarExpanded: boolean;
	hollamaMetadata: HollamaMetadata;
	reasoningLevels?: Record<string, ThinkLevel>;
}

export const DEFAULT_SETTINGS: Settings = {
	models: [],
	lastUsedModels: [],
	lastUpdateCheck: null,
	autoCheckForUpdates: false,
	userTheme: 'light',
	userLanguage: null,
	sidebarExpanded: true,
	hollamaMetadata: {
		currentVersion: version,
		isDocker: PUBLIC_ADAPTER === 'docker-node'
	}
};
