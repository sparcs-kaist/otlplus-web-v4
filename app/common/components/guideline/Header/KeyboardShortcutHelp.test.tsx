import { MemoryRouter } from "react-router-dom"
import { describe, expect, it, vi } from "vitest"

import { fireEvent, render, screen } from "@/test/test-utils"

import KeyboardShortcutHelp from "./KeyboardShortcutHelp"

vi.mock("react-i18next", () => ({
    useTranslation: () => ({ t: (key: string) => key }),
}))

const renderHelp = (pathname: string) =>
    render(
        <MemoryRouter initialEntries={[pathname]}>
            <KeyboardShortcutHelp />
        </MemoryRouter>,
    )

describe("KeyboardShortcutHelp", () => {
    it.each(["/", "/dictionary", "/friends/invite"])(
        "does not show the header action on %s",
        (pathname) => {
            renderHelp(pathname)

            expect(
                screen.queryByRole("button", { name: "header.keyboardShortcuts" }),
            ).not.toBeInTheDocument()
        },
    )

    it("shows read-only shortcuts on the friends page", () => {
        renderHelp("/friends")

        fireEvent.click(screen.getByRole("button", { name: "header.keyboardShortcuts" }))

        expect(
            screen.getByRole("dialog", { name: "header.keyboardShortcuts" }),
        ).toBeInTheDocument()
        expect(screen.getByText("friends.shortcutItemCopy")).toBeInTheDocument()
        expect(
            screen.queryByText("timetable.shortcuts.lecturePaste"),
        ).not.toBeInTheDocument()
    })

    it("shows editing shortcuts on the timetable page", () => {
        renderHelp("/timetable/")

        fireEvent.click(screen.getByRole("button", { name: "header.keyboardShortcuts" }))

        expect(screen.getByText("timetable.shortcuts.lectureCut")).toBeInTheDocument()
        expect(screen.getByText("timetable.shortcuts.lecturePaste")).toBeInTheDocument()
        expect(screen.queryByText("friends.shortcutItemCopy")).not.toBeInTheDocument()
    })

    it("toggles the modal with the documented modifier shortcut", () => {
        renderHelp("/friends")

        fireEvent.keyDown(document.body, {
            key: "/",
            ctrlKey: true,
            metaKey: true,
        })
        expect(
            screen.getByRole("dialog", { name: "header.keyboardShortcuts" }),
        ).toBeInTheDocument()

        fireEvent.keyDown(document.body, {
            key: "/",
            ctrlKey: true,
            metaKey: true,
        })
        expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    })
})
