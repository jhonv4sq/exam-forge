/** A line with nothing but an image path marks where the image goes */
export const IMAGE_LINE = /^[ \t]*(\S+\.(?:png|jpe?g|gif|webp|svg))[ \t]*$/gim

// Some browsers cut a reading after about 15 seconds, so a long text is read in parts
const MAX_LENGTH = 180

/** The text as it should be heard: without images, addresses or marks */
export const getSpeechText = (text: string): string =>
    text
        .replace(IMAGE_LINE, '')
        // [title](address)
        .replace(/\[([^\]\n]+)\]\([^)\s]+\)/g, '$1')
        .replace(/https?:\/\/[^\s)]+/g, '')
        // A tag is read by its name, as the texts that mention one show it
        .replace(/<\/?([a-z][\w-]*)(?:\s[^<>]*)?\/?>/gi, ' $1 ')
        // Gaps, such as [Box 1], are read by their name and never by the answer in them
        .replace(/[[\]]/g, ' ')
        .replace(/\*\*|`/g, '')
        .replace(/[^\S\n]+/g, ' ')
        .replace(/ ?\n\s*/g, '\n')
        .trim()

/** Splits a text into short parts, by sentences if possible */
export const splitSpeech = (text: string): string[] => {
    const parts: string[] = []

    for (const line of text.split('\n')) {
        let part = ''

        for (const sentence of line.split(/(?<=[.!?:;]) /)) {
            // Only a sentence that is too long on its own is cut between words
            const pieces = sentence.length > MAX_LENGTH ? sentence.split(' ') : [sentence]

            for (const piece of pieces) {
                if (part && part.length + piece.length >= MAX_LENGTH) {
                    parts.push(part)
                    part = ''
                }

                part = part ? `${part} ${piece}` : piece
            }
        }

        if (part) parts.push(part)
    }

    // Without a letter or a number there is nothing to say
    return parts.filter((part) => /[\p{L}\p{N}]/u.test(part))
}
