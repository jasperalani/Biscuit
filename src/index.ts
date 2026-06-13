(function () {

})();

function createCookie(name: string, value: string, expiry?: Date | string, path?: string) {

    if (typeof expiry === "string") {
        expiry = new Date(expiry);

        if (isNaN(expiry.getTime())) {
            throw new Error("Invalid expiry date");
        }
    }

    let cookieString = `${name}=${value}`;
    if (expiry) {
        cookieString += `; expires=${expiry.toUTCString()}`;
    }
    if (path) {
        cookieString += `; path=${path}`;
    }

    document.cookie = cookieString;
}

declare global {
    interface Window {
        createCookie: typeof createCookie;
    }
}

window.createCookie = createCookie;

export {};