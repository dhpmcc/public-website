// Pad 0-based index into a 1-based two-digit label
export function formatIndexLabel(idx: number): string {
    const num = idx + 1;
    if (num < 10) {
        return "0" + String(num);
    }
    return String(num);
}

export function getCopyrightYears(startYear: number, currYear: number): string {
    if (currYear <= startYear) {
        return String(startYear);
    }
    return startYear + "–" + currYear;
}

export function normalizePath(rawPath: string): string {
    let clean = rawPath;

    if (clean.endsWith(".html")) {
        clean = clean.slice(0, -5);
    }
    if (clean.length > 1 && clean.endsWith("/")) {
        clean = clean.slice(0, -1);
    }
    return clean === "" ? "/" : clean;
}

export function isActiveRoute(currPath: string, targetHref: string): boolean {
    const normCurr = normalizePath(currPath);
    const normTarget = normalizePath(targetHref);

    if (normTarget === "/") {
        return normCurr === "/";
    }
    // Keep alias routes highlighted under their main nav link
    if (normTarget === "/team" && normCurr === "/our-team") {
        return true;
    }
    if (
        normTarget === "/workshops-and-seminars" &&
        (normCurr === "/workshops" || normCurr === "/seminars")
    ) {
        return true;
    }
    return normCurr === normTarget;
}

export function isExternalUrl(url: string): boolean {
    return url.startsWith("http://") || url.startsWith("https://");
}
