export type DeviceType = "mobile" | "tablet" | "laptop" | "desktop" | "wide"

export const breakpoints: Record<DeviceType, number> = {
    mobile: 720,
    tablet: 960,
    laptop: 1440,
    desktop: 1700,
    wide: Infinity,
}

// 모의시간표는 공통 기기 구분과 별도로 1열, 2열, 4열 레이아웃을 사용한다.
const twoColumnMinWidth = 1024
const fourColumnMinWidth = 1280
export const singleColumnTimetableQuery = `(width < ${twoColumnMinWidth}px)`
export const twoColumnTimetableQuery = `(${twoColumnMinWidth}px <= width < ${fourColumnMinWidth}px)`
export const compactTimetableQuery = `(width < ${fourColumnMinWidth}px)`
