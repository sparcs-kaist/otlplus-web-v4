import { describe, expect, it } from "vitest"

import type { SearchParamsType } from "@/common/components/search/SearchArea"

import createDictionarySearchParams from "./createDictionarySearchParams"

describe("createDictionarySearchParams", () => {
    it("serializes department codes", () => {
        const params = {
            keyword: "algorithm",
            departmentCode: ["CS", undefined, null],
        }

        expect(
            createDictionarySearchParams(
                params as unknown as SearchParamsType,
            ).toString(),
        ).toBe("keyword=algorithm&departmentCode=CS")
    })
})
