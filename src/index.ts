(function () {

})();

function createCookie(name: string, value: string, expiry?: Date, path?: string) {

    let cookieString = `${name}=${value}`;
    if (expiry) {
        cookieString += `; expires=${expiry.toString()}`;
    }
    if (path) {
        cookieString += `; path=${path}`;
    }
    console.log(cookieString);
    document.cookie = cookieString;
    // document.cookie = "username=John Doe; expires=Thu, 18 Dec 2013 12:00:00 UTC; path=/";
}