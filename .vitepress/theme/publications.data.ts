import { createContentLoader, type ContentData } from 'vitepress'
import { publicationGlobs } from '../site.ts'

export default createContentLoader(publicationGlobs)
export declare const data: ContentData[]
