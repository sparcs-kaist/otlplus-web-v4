export interface KeyboardShortcut {
    readonly description: string
    readonly keyCombinations: readonly (readonly string[])[]
}

export interface KeyboardShortcutSection {
    readonly title: string
    readonly shortcuts: readonly KeyboardShortcut[]
    readonly fullWidth?: boolean
    readonly columns?: 1 | 2
}
