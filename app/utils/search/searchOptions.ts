/*
    [<API에 요청 보내는 type>, i18n string]
*/

// 이거 i18n 뺀 것도 어떻게 보면 임시 방편인데 추후 수정하겠음

export const getTypeOptions = () =>
    [
        ["BR", "common.type.basicRequiredShort"],
        ["BE", "common.type.basicElectiveShort"],
        ["MR", "common.type.majorRequiredShort"],
        ["ME", "common.type.majorElectiveShort"],
        ["MGC", "common.type.mandatoryGeneralCourseShort"],
        ["HSE", "common.type.humanitiesSocialElectiveShort"],
        ["GR", "common.type.generalRequiredShort"],
        ["EG", "common.type.electiveGraduateShort"],
        ["OE", "common.type.otherElectiveShort"],
        ["ETC", "common.type.etcShort"],
    ] as const

const DepartmentOptions = [
    ["HSS", "common.department.hssShort"],
    ["CE", "common.department.ceShort"],
    ["BTM", "common.department.btmShort"],
    ["ME", "common.department.meShort"],
    ["PH", "common.department.phShort"],
    ["BiS", "common.department.bisShort"],
    ["IE", "common.department.ieShort"],
    ["ID", "common.department.idShort"],
    ["BS", "common.department.bsShort"],
    ["MAS", "common.department.masShort"],
    ["NQE", "common.department.nqeShort"],
    ["EE", "common.department.eeShort"],
    ["CS", "common.department.csShort"],
    ["AE", "common.department.aeShort"],
    ["CH", "common.department.chShort"],
    ["CBE", "common.department.cbeShort"],
    ["MS", "common.department.msShort"],
    ["TS", "common.department.tsShort"],
    ["SS", "common.department.ssShort"],
    ["BCS", "common.department.bcsShort"],
    ["AIC", "common.department.aicShort"],
    ["ETC", "common.department.etcShort"],
] as const

export const getDepartmentOptions = () => DepartmentOptions

export function resolveDepartmentPriorityCodes(
    userDepartments: readonly { id: number; code?: string }[],
    departmentOptions: readonly { id: number; code: string }[],
): string[] {
    const codesById = new Map(
        departmentOptions.map(({ id, code }) => [id, code] as const),
    )

    return Array.from(
        new Set(
            userDepartments.flatMap(({ id, code }) => {
                const resolvedCode = code ?? codesById.get(id)
                return resolvedCode === undefined ? [] : [resolvedCode]
            }),
        ),
    )
}

export function prioritizeDepartmentOptions<
    T extends readonly (readonly [code: string, label: string])[],
>(options: T, priorityCodes: readonly string[]): T {
    const optionsByCode = new Map(options.map((option) => [option[0], option]))
    const prioritizedCodes = new Set<string>()
    const prioritized = priorityCodes.flatMap((code) => {
        const option = optionsByCode.get(code)
        if (option === undefined || prioritizedCodes.has(code)) return []

        prioritizedCodes.add(code)
        return [option]
    })

    return [
        ...prioritized,
        ...options.filter(([code]) => !prioritizedCodes.has(code)),
    ] as unknown as T
}

export function remapDepartmentSelection(
    previousOptions: readonly (readonly [code: string, label: string])[],
    nextOptions: readonly (readonly [code: string, label: string])[],
    previousSelection: readonly boolean[],
): boolean[] {
    const selectedCodes = new Set(
        previousOptions.flatMap(([code], index) =>
            previousSelection[index] ? [code] : [],
        ),
    )

    return nextOptions.map(([code]) => selectedCodes.has(code))
}

export const getLevelOptions = () =>
    [
        [100, "common.level.100sShort"],
        [200, "common.level.200sShort"],
        [300, "common.level.300sShort"],
        [400, "common.level.400sShort"],
        [500, "common.level.500sShort"],
        [600, "common.level.600sShort"],
        [700, "common.level.700sShort"],
        [800, "common.level.800sShort"],
        [900, "common.level.900sShort"],
    ] as const

export const getTermOptions = () =>
    [
        [3, "common.term.3yearsShort"],
        [1, "common.term.1yearShort"],
        [0, "common.term.thisSemesterShort"],
    ] as const
