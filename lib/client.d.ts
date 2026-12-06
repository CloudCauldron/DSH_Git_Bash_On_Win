import en from '../locale/en.json';
import zh from '../locale/zh.json';
declare module '@deepseek-ai/dsh-client-ui-slots' {
    interface LocaleNamespaceMap {
        'dsh-git-bash-on-win': keyof typeof en.messages | keyof typeof zh.messages;
    }
}
declare global {
    interface Window {
        __ModuleLoader__: {
            load(entry: {
                id: string;
                factory(require: (name: string) => unknown): unknown;
            }): void;
        };
    }
}
