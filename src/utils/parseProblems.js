import { PLATFORM_DOMAINS } from "../constants/appConstants";

/* Helper: converts a URL slug like "two-sum" into "Two Sum" */
function formatSlugToTitle(slug) {

    const words = slug
        .split("-")
        .filter((word) => {
            return word.length > 0;
        });

    const capitalizedWords = words.map((word) => {

        const firstLetter = word.charAt(0).toUpperCase();
        const restOfWord = word.slice(1);

        return firstLetter + restOfWord;
    });

    const formattedTitle = capitalizedWords.join(" ");

    return formattedTitle;
}

/* Helper: finds the matching platform using our PLATFORM_DOMAINS config map */
function detectPlatform(hostname) {

    const cleanHost = hostname
        .toLowerCase()
        .replace("www.", "");

    if (PLATFORM_DOMAINS[cleanHost]) {
        return PLATFORM_DOMAINS[cleanHost];
    }

    return "Other";
}

/* Factory function: converts any raw URL string into one uniform problem object */
function parseProblemUrl(rawUrl) {

    const trimmedUrl = rawUrl.trim();

    if (!trimmedUrl) {
        return null;
    }

    let parsedUrl;

    try {
        parsedUrl = new URL(trimmedUrl);
    } catch (error) {
        console.log("Invalid URL pasted:", error);
        return null;
    }

    const platform = detectPlatform(parsedUrl.hostname);

    const pathSegments = parsedUrl.pathname
        .split("/")
        .filter((segment) => {
            return segment.length > 0;
        });

    /* Remove generic trailing parts like "description" or "submissions" */
    const ignoredSegments = [
        "problems",
        "problem",
        "description",
        "submissions",
        "editorial",
        "challenges",
        "problemset",
        "0",
        "1"
    ];

    const meaningfulSegments = pathSegments.filter((segment) => {
        return !ignoredSegments.includes(segment.toLowerCase());
    });

    let title = "Untitled Problem";

    if (meaningfulSegments.length > 0) {
        const lastSegment = meaningfulSegments[meaningfulSegments.length - 1];
        title = formatSlugToTitle(lastSegment);
    }

    /* Strip tracking query params (?envType=...) so the same problem isn't saved twice */
    const cleanUrl = parsedUrl.origin + parsedUrl.pathname;

    const result = {
        title: title,
        platform: platform,
        problemUrl: cleanUrl
    };

    return result;
}

export default parseProblemUrl;