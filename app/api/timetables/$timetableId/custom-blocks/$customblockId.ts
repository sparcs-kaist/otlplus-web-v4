import { z } from "zod"

import { CustomBlockSchema } from "@/common/schemas/customBlock"
import { CustomBlockInputSchema } from "@/common/schemas/timetableItem"

// PATCH /api/timetables/:timetableId/custom-blocks/:customblockId
export const PATCHRequest = CustomBlockInputSchema.partial()

export const PATCHResponse = CustomBlockSchema

export type PATCHCustomBlockBody = z.infer<typeof PATCHRequest>
export type PATCHCustomBlockResponse = z.infer<typeof PATCHResponse>

// DELETE /api/timetables/:timetableId/custom-blocks/:customblockId
export const DELETERequest = z.object({})

export const DELETEResponse = z.object({
    id: z.number().int(),
})

export type DELETECustomBlockResponse = z.infer<typeof DELETEResponse>
