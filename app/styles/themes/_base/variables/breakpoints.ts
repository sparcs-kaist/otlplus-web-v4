export type DeviceType = "mobile" | "tablet" | "laptop" | "desktop" | "wide"

export const breakpoints: Record<DeviceType, number> = {
    mobile: 720,
    tablet: 960,
    laptop: 1440,
    desktop: 1700,
    wide: Infinity,
}

// 과목 목록과 상세를 나란히 표시할 수 있는 최소 폭을 모의시간표 페이지에서만 별도로 적용한다.
export const compactTimetableQuery = "(width < 1280px)"
