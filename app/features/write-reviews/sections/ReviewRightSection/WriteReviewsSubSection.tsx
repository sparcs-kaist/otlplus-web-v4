import { useEffect } from "react"

import styled from "@emotion/styled"
import { Trans, useTranslation } from "react-i18next"
import { useInView } from "react-intersection-observer"

import Credits from "@/common/components/Credits"
import Line from "@/common/components/Line"
import LoadingCircle from "@/common/components/LoadingCircle"
import ReviewBlock from "@/common/components/reviews/ReviewBlock"
import ReviewWritingBlock from "@/common/components/reviews/ReviewWritingBlock"
import { ReviewModeEnum } from "@/common/enum/reviewModeEnum"
import FlexWrapper from "@/common/primitives/FlexWrapper"
import Typography from "@/common/primitives/Typography"
import type { WriteReviewsSelectedLectureType } from "@/routes/write-reviews"
import { useInfiniteAPI } from "@/utils/api/useInfiniteAPI"

const NoReviewText = styled(Typography)`
    width: 100%;
    flex-grow: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 0;
    text-align: center;
    word-break: keep-all;
`

interface WriteReviewsSubSectionType {
    selectedLecture: WriteReviewsSelectedLectureType | null
}

function WriteReviewsSubSection({ selectedLecture }: WriteReviewsSubSectionType) {
    const { t } = useTranslation()
    const { query, setParams, data } = useInfiniteAPI("GET", "/reviews", {
        infinites: ["reviews"],
        initialOffset: 0,
        limit: 10,
        enabled: selectedLecture !== null,
    })

    const { ref, inView } = useInView({ threshold: 0 })

    useEffect(() => {
        if (inView && query.hasNextPage && !query.isFetchingNextPage) {
            query.fetchNextPage()
        }
    }, [inView])

    useEffect(() => {
        if (selectedLecture === null) return
        setParams({
            mode: ReviewModeEnum.DEFAULT,
            courseId: selectedLecture.courseId,
            professorId: selectedLecture.professors[0]?.id,
            year: selectedLecture.year,
            semester: selectedLecture.semester,
        })
    }, [selectedLecture])

    return selectedLecture === null ? (
        <FlexWrapper
            direction="column"
            align="stretch"
            justify="center"
            flex={"1 1 auto"}
            gap={12}
        >
            <Credits />
        </FlexWrapper>
    ) : query.isLoading ? (
        <FlexWrapper
            direction="column"
            align="stretch"
            justify="center"
            flex={"1 1 auto"}
            gap={12}
        >
            <LoadingCircle />
        </FlexWrapper>
    ) : (
        <FlexWrapper direction="column" align="stretch" gap={12} flex="1 1 auto">
            <FlexWrapper direction="column" gap={12} align="center">
                <Typography type="NormalBold" color="Text.default">
                    <Trans
                        i18nKey="writeReviews.write.title"
                        values={{ lectureName: selectedLecture.name }}
                    />
                </Typography>
                <ReviewWritingBlock
                    name={selectedLecture.name}
                    lectureId={selectedLecture.lectureId}
                    professors={selectedLecture.professors}
                    year={selectedLecture.year}
                    semester={selectedLecture.semester}
                />
            </FlexWrapper>
            <Line height={1} color="Line.default" />
            <FlexWrapper direction="column" gap={12} align="stretch" flex="1 1 auto">
                <FlexWrapper direction="column" gap={0} align="center">
                    <Typography type="NormalBold" color="Text.default">
                        <Trans
                            i18nKey="writeReviews.write.related"
                            values={{ lectureName: selectedLecture.name }}
                        />
                    </Typography>
                </FlexWrapper>
                {query.isSuccess && data?.reviews.length === 0 && (
                    <NoReviewText type="Bigger" color="Text.placeholder" role="status">
                        {t("common.review.empty")}
                    </NoReviewText>
                )}
                {data?.reviews.map((review) => (
                    <ReviewBlock review={review} key={review.id} />
                ))}

                {query.hasNextPage && <LoadingCircle ref={ref} />}
            </FlexWrapper>
        </FlexWrapper>
    )
}

export default WriteReviewsSubSection
