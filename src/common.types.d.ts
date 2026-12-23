export type BundleThemeArgsType = Record<string, any> & {
    watch?: boolean;
    mode?: 'development' | 'production';
    verbose?: boolean;
};

export type WatcherType = {
    close: () => Promise<void> | void;
    on: (eventName: 'change', callback: (filePath: string) => void) => WatcherType;
};
