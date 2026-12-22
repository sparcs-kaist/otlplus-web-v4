import { useEffect, useState } from "react"

import styled from "@emotion/styled"
import KeyboardIcon from "@mui/icons-material/Keyboard"
import { useTranslation } from "react-i18next"
import { useLocation } from "react-router-dom"

import Modal from "@/common/components/Modal"
import { OSEnum } from "@/common/enum/osEnum"
import type { KeyboardShortcut } from "@/common/interface/KeyboardShortcut"
import Icon from "@/common/primitives/Icon"
import Typography from "@/common/primitives/Typography"
import { createFriendShortcutSections } from "@/features/friends/keyboardShortcutSections"
import { createTimetableShortcutSections } from "@/features/timetable/keyboardShortcutSections"
import { media } from "@/styles/themes/media"
import { getPlatform } from "@/utils/getPlatform"

const ShortcutButton = styled.button`
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: ${({ theme }) => theme.colors.Text.default};
    cursor: pointer;

    &:hover {
        color: ${({ theme }) => theme.colors.Highlight.default};
    }
`

const Sections = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px 32px;
    width: min(800px, calc(100dvw - 80px));

    ${media.tablet} {
        grid-template-columns: minmax(0, 1fr);
        width: auto;
        max-height: calc(100dvh - 128px);
        overflow-y: auto;
    }
`

const Section = styled.section<{ fullWidth: boolean }>`
    min-width: 0;
    grid-column: ${({ fullWidth }) => (fullWidth ? "1 / -1" : "auto")};
`

const SectionTitle = styled(Typography)`
    margin-bottom: 8px;
`

const ShortcutRows = styled.div<{ columns: 1 | 2 }>`
    display: grid;
    grid-template-columns: repeat(${({ columns }) => columns}, minmax(0, 1fr));
    column-gap: 32px;

    ${media.tablet} {
        grid-template-columns: minmax(0, 1fr);
    }
`

const ShortcutRow = styled.div`
    display: flex;
    min-width: 0;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 8px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.Line.default};
`

const KeyCombinations = styled.div`
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
`

const KeyCombination = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 5px;
`

const Keycap = styled.kbd`
    display: inline-block;
    min-width: 18px;
    height: 18px;
    box-sizing: border-box;
    padding: 3px 6px;
    border: 1px solid ${({ theme }) => theme.colors.Line.default};
    border-radius: 3px;
    background-color: ${({ theme }) => theme.colors.Background.Block.dark};
    box-shadow: inset 0 -1px 0 ${({ theme }) => theme.colors.Line.default};
    color: ${({ theme }) => theme.colors.Text.default};
    font-size: 11px;
    line-height: 10px;
    text-align: center;
    vertical-align: middle;
`

type ShortcutPage = "timetable" | "friends"

const getShortcutPage = (pathname: string): ShortcutPage | null => {
    const normalizedPathname = pathname.replace(/\/+$/, "") || "/"
    if (normalizedPathname === "/timetable") return "timetable"
    if (normalizedPathname === "/friends") return "friends"
    return null
}

export default function KeyboardShortcutHelp() {
    const { t } = useTranslation()
    const { pathname } = useLocation()
    const shortcutPage = getShortcutPage(pathname)
    const [isOpen, setIsOpen] = useState(false)
    const platform = getPlatform()
    const usesCommandKey = platform === OSEnum.IOS || platform === OSEnum.MAC

    useEffect(() => {
        setIsOpen(false)
    }, [pathname])

    useEffect(() => {
        if (shortcutPage === null) return

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.isComposing || event.key !== "/") return
            const target = event.target as HTMLElement
            if (
                target.tagName === "INPUT" ||
                target.tagName === "TEXTAREA" ||
                target.tagName === "SELECT" ||
                target.isContentEditable
            )
                return

            const hasModifier = usesCommandKey ? event.metaKey : event.ctrlKey
            if (!hasModifier) return

            event.preventDefault()
            setIsOpen((previous) => !previous)
        }

        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [usesCommandKey, shortcutPage])

    if (shortcutPage === null) return null

    const title = t("header.keyboardShortcuts")
    const modifierKey = usesCommandKey ? "⌘ Cmd" : "Ctrl"
    const sections =
        shortcutPage === "timetable"
            ? createTimetableShortcutSections(t, modifierKey)
            : createFriendShortcutSections(t, modifierKey)

    return (
        <>
            <ShortcutButton
                type="button"
                aria-label={title}
                title={title}
                onClick={() => setIsOpen(true)}
            >
                <Icon size={18}>
                    <KeyboardIcon />
                </Icon>
            </ShortcutButton>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title={title}>
                <Sections>
                    {sections.map(({ title, fullWidth, columns, shortcuts }) => (
                        <Section key={title} fullWidth={fullWidth ?? false}>
                            <SectionTitle type="BiggerBold" color="Text.default">
                                {title}
                            </SectionTitle>
                            <ShortcutRows columns={columns ?? 1}>
                                {shortcuts.map((shortcut) => (
                                    <Shortcut key={shortcut.description} {...shortcut} />
                                ))}
                            </ShortcutRows>
                        </Section>
                    ))}
                </Sections>
            </Modal>
        </>
    )
}

function Shortcut({ description, keyCombinations }: KeyboardShortcut) {
    return (
        <ShortcutRow>
            <Typography type="Normal" color="Text.default">
                {description}
            </Typography>
            <KeyCombinations
                aria-label={keyCombinations
                    .map((combination) => combination.join(" + "))
                    .join(" or ")}
            >
                {keyCombinations.map((combination, index) => (
                    <KeyCombination key={combination.join("-")}>
                        {index > 0 && (
                            <Typography
                                aria-hidden="true"
                                type="Small"
                                color="Text.placeholder"
                            >
                                /
                            </Typography>
                        )}
                        {combination.map((key) => (
                            <Keycap key={key}>{key}</Keycap>
                        ))}
                    </KeyCombination>
                ))}
            </KeyCombinations>
        </ShortcutRow>
    )
}
