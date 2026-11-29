import { describe, expect, it } from "vitest"

import {
    prioritizeDepartmentOptions,
    remapDepartmentSelection,
    resolveDepartmentPriorityCodes,
} from "./searchOptions"

const options = [
    ["HSS", "Humanities"],
    ["EE", "Electrical Engineering"],
    ["CS", "Computer Science"],
    ["ME", "Mechanical Engineering"],
] as const

describe("resolveDepartmentPriorityCodes", () => {
    it("maps user department ids to codes while preserving priority", () => {
        expect(
            resolveDepartmentPriorityCodes(
                [{ id: 3 }, { id: 2 }, { id: 3 }, { id: 99 }],
                [
                    { id: 2, code: "EE" },
                    { id: 3, code: "CS" },
                ],
            ),
        ).toEqual(["CS", "EE"])
    })
})

describe("prioritizeDepartmentOptions", () => {
    it("places major and interested departments first without duplicates", () => {
        expect(
            prioritizeDepartmentOptions(options, ["CS", "EE", "CS", "UNKNOWN"]),
        ).toEqual([
            ["CS", "Computer Science"],
            ["EE", "Electrical Engineering"],
            ["HSS", "Humanities"],
            ["ME", "Mechanical Engineering"],
        ])
    })

    it("preserves the default order without priorities", () => {
        expect(prioritizeDepartmentOptions(options, [])).toEqual(options)
    })
})

describe("remapDepartmentSelection", () => {
    it("preserves selected departments when their order changes", () => {
        const prioritized = prioritizeDepartmentOptions(options, ["CS", "EE"])

        expect(
            remapDepartmentSelection(options, prioritized, [false, true, true, false]),
        ).toEqual([true, true, false, false])
    })
})
