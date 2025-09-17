import * as v from "valibot";

export const createapp = v.object({
    appname: v.string(),
    bundleid: v.string(),
    bundleversion: v.string(),
    icon57: v.optional(v.string()),
    icon512: v.optional(v.string())
})